import { getDb } from "./db";
import { orders, orderItems, Order, InsertOrder, OrderItem, InsertOrderItem } from "../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Create a new order with items
 */
export async function createOrder(
  orderData: InsertOrder,
  items: InsertOrderItem[]
): Promise<{ order: Order; items: OrderItem[] }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    // Insert order
    const result = await db.insert(orders).values(orderData);
    const orderId = (result as any).insertId as number;

    // Insert order items
    await db
      .insert(orderItems)
      .values(items.map((item) => ({ ...item, orderId })));

    // Fetch the created order and items
    const createdOrderResult = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
    const createdItemsResult = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
    
    const createdOrder = createdOrderResult[0];
    const createdItems = createdItemsResult;

    if (!createdOrder) {
      throw new Error("Failed to create order");
    }

    return { order: createdOrder, items: createdItems };
  } catch (error) {
    console.error("Failed to create order:", error);
    throw error;
  }
}

/**
 * Get order by ID
 */
export async function getOrderById(orderId: number): Promise<Order | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const result = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("Failed to get order:", error);
    return null;
  }
}

/**
 * Get order items by order ID
 */
export async function getOrderItems(orderId: number): Promise<OrderItem[]> {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
  } catch (error) {
    console.error("Failed to get order items:", error);
    return [];
  }
}

/**
 * Update order status
 */
export async function updateOrderStatus(
  orderId: number,
  status: Order["status"]
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, orderId));
  } catch (error) {
    console.error("Failed to update order status:", error);
    throw error;
  }
}

/**
 * Update payment status
 */
export async function updatePaymentStatus(
  orderId: number,
  paymentStatus: Order["paymentStatus"],
  stripePaymentIntentId?: string
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    await db
      .update(orders)
      .set({
        paymentStatus,
        stripePaymentIntentId,
        updatedAt: new Date(),
      })
      .where(eq(orders.id, orderId));
  } catch (error) {
    console.error("Failed to update payment status:", error);
    throw error;
  }
}

/**
 * Update Shopify order ID
 */
export async function updateShopifyOrderId(
  orderId: number,
  shopifyOrderId: string
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    await db
      .update(orders)
      .set({ shopifyOrderId, updatedAt: new Date() })
      .where(eq(orders.id, orderId));
  } catch (error) {
    console.error("Failed to update Shopify order ID:", error);
    throw error;
  }
}

/**
 * Get orders by email
 */
export async function getOrdersByEmail(email: string): Promise<Order[]> {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(orders).where(eq(orders.email, email));
  } catch (error) {
    console.error("Failed to get orders by email:", error);
    return [];
  }
}
