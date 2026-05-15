import { env } from "./_core/env";

interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  price: number;
  image: string;
  variants: ShopifyVariant[];
}

interface ShopifyVariant {
  id: string;
  title: string;
  price: number;
  sku: string;
}

/**
 * Shopify REST API Client
 * Uses the Admin API to fetch products and manage orders
 */
export class ShopifyClient {
  private baseUrl: string;
  private accessToken: string;
  private storeName: string;

  constructor() {
    this.storeName = env.shopifyStoreName || "";
    // Use Catalog API Key for authentication
    this.accessToken = env.shopifyCatalogApiKey || env.shopifyAdminToken || env.shopifyAccessToken || env.shopifyApiKey || "";
    this.baseUrl = `https://${this.storeName}.myshopify.com/admin/api/2024-01`;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      "X-Shopify-Access-Token": this.accessToken,
      "Content-Type": "application/json",
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Shopify API error: ${error.errors?.[0]?.message || response.statusText}`);
    }

    return response.json();
  }

  /**
   * Fetch all products from Shopify
   */
  async getProducts(limit = 50): Promise<ShopifyProduct[]> {
    try {
      const data: any = await this.request(`/products.json?limit=${limit}`);
      return data.products.map((product: any) => ({
        id: product.id.toString(),
        title: product.title,
        handle: product.handle,
        description: product.body_html,
        price: parseFloat(product.variants[0]?.price || "0"),
        image: product.image?.src || "",
        variants: product.variants.map((v: any) => ({
          id: v.id.toString(),
          title: v.title,
          price: parseFloat(v.price),
          sku: v.sku,
        })),
      }));
    } catch (error) {
      console.error("Failed to fetch Shopify products:", error);
      throw error;
    }
  }

  /**
   * Fetch a single product by handle
   */
  async getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
    try {
      const data: any = await this.request(`/products.json?handle=${handle}`);
      if (!data.products.length) return null;

      const product = data.products[0];
      return {
        id: product.id.toString(),
        title: product.title,
        handle: product.handle,
        description: product.body_html,
        price: parseFloat(product.variants[0]?.price || "0"),
        image: product.image?.src || "",
        variants: product.variants.map((v: any) => ({
          id: v.id.toString(),
          title: v.title,
          price: parseFloat(v.price),
          sku: v.sku,
        })),
      };
    } catch (error) {
      console.error("Failed to fetch Shopify product:", error);
      return null;
    }
  }

  /**
   * Create an order in Shopify
   */
  async createOrder(orderData: {
    email: string;
    lineItems: Array<{ variantId: string; quantity: number }>;
    shippingAddress?: {
      firstName: string;
      lastName: string;
      address1: string;
      address2?: string;
      city: string;
      province: string;
      zip: string;
      country: string;
    };
  }) {
    try {
      const payload = {
        order: {
          email: orderData.email,
          line_items: orderData.lineItems.map((item) => ({
            variant_id: item.variantId,
            quantity: item.quantity,
          })),
          shipping_address: orderData.shippingAddress,
        },
      };

      const data: any = await this.request("/orders.json", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      return data.order;
    } catch (error) {
      console.error("Failed to create Shopify order:", error);
      throw error;
    }
  }

  /**
   * Test the connection to Shopify
   */
  async testConnection(): Promise<boolean> {
    try {
      const data: any = await this.request("/shop.json");
      return !!data.shop?.id;
    } catch (error) {
      console.error("Shopify connection test failed:", error);
      return false;
    }
  }
}

export const shopifyClient = new ShopifyClient();
