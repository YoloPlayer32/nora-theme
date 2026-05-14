import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCart } from "./useCart";

describe("useCart Hook", () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("should initialize with empty cart", () => {
    const { result } = renderHook(() => useCart());

    expect(result.current.cart.items).toEqual([]);
    expect(result.current.cart.total).toBe(0);
    expect(result.current.getItemCount()).toBe(0);
  });

  it("should add item to cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        1
      );
    });

    expect(result.current.cart.items).toHaveLength(1);
    expect(result.current.cart.items[0].quantity).toBe(1);
    expect(result.current.cart.total).toBe(49.99);
    expect(result.current.getItemCount()).toBe(1);
  });

  it("should increase quantity if item already exists", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        1
      );
    });

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        2
      );
    });

    expect(result.current.cart.items).toHaveLength(1);
    expect(result.current.cart.items[0].quantity).toBe(3);
    expect(result.current.cart.total).toBe(149.97);
    expect(result.current.getItemCount()).toBe(3);
  });

  it("should add different variants as separate items", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        1
      );
    });

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 59.99,
          variant: "bamboo",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        1
      );
    });

    expect(result.current.cart.items).toHaveLength(2);
    expect(result.current.cart.total).toBe(109.98);
    expect(result.current.getItemCount()).toBe(2);
  });

  it("should remove item from cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        2
      );
    });

    act(() => {
      result.current.removeFromCart("classic-collection", "classic", "Soft Pink");
    });

    expect(result.current.cart.items).toHaveLength(0);
    expect(result.current.cart.total).toBe(0);
    expect(result.current.getItemCount()).toBe(0);
  });

  it("should update quantity", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        2
      );
    });

    act(() => {
      result.current.updateQuantity("classic-collection", "classic", "Soft Pink", 5);
    });

    expect(result.current.cart.items[0].quantity).toBe(5);
    expect(result.current.cart.total).toBe(249.95);
    expect(result.current.getItemCount()).toBe(5);
  });

  it("should remove item when quantity is set to 0", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        1
      );
    });

    act(() => {
      result.current.updateQuantity("classic-collection", "classic", "Soft Pink", 0);
    });

    expect(result.current.cart.items).toHaveLength(0);
    expect(result.current.cart.total).toBe(0);
  });

  it("should clear cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        3
      );
    });

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cart.items).toHaveLength(0);
    expect(result.current.cart.total).toBe(0);
    expect(result.current.getItemCount()).toBe(0);
  });

  it("should persist cart to localStorage", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
        1
      );
    });

    const savedCart = JSON.parse(localStorage.getItem("nora_cart") || "{}");
    expect(savedCart.items).toHaveLength(1);
    expect(savedCart.total).toBe(49.99);
  });

  it("should load cart from localStorage", () => {
    const mockCart = {
      items: [
        {
          id: "classic-collection",
          name: "NØRA Premium Collection",
          price: 49.99,
          quantity: 2,
          variant: "classic",
          color: "Soft Pink",
          image: "https://example.com/image.jpg",
        },
      ],
      total: 99.98,
    };

    localStorage.setItem("nora_cart", JSON.stringify(mockCart));

    const { result } = renderHook(() => useCart());

    // Wait for the effect to run
    expect(result.current.cart.items).toHaveLength(1);
    expect(result.current.cart.total).toBe(99.98);
  });
});
