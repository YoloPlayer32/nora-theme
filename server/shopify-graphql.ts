import { env } from "./_core/env";

interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  price: number;
  image: string;
}

/**
 * Shopify GraphQL Storefront API Client
 * Uses the public Storefront API - no authentication required!
 */
export class ShopifyGraphQLClient {
  private storeName: string;
  private baseUrl: string;

  constructor() {
    this.storeName = env.shopifyStoreName || "";
    // Use the public GraphQL endpoint - no token needed
    this.baseUrl = `https://${this.storeName}.myshopify.com/api/2024-01/graphql.json`;
  }

  private async request<T>(query: string): Promise<T> {
    try {
      const response = await fetch(this.baseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`Shopify API error: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.errors) {
        throw new Error(`GraphQL error: ${data.errors[0]?.message}`);
      }

      return data.data;
    } catch (error) {
      console.error("Shopify GraphQL request failed:", error);
      throw error;
    }
  }

  /**
   * Fetch all products from Shopify using GraphQL
   */
  async getProducts(limit = 50): Promise<ShopifyProduct[]> {
    const query = `
      query {
        products(first: ${limit}) {
          edges {
            node {
              id
              title
              handle
              description
              priceRange {
                minVariantPrice {
                  amount
                }
              }
              featuredImage {
                url
              }
            }
          }
        }
      }
    `;

    try {
      const data: any = await this.request(query);
      return data.products.edges.map((edge: any) => ({
        id: edge.node.id,
        title: edge.node.title,
        handle: edge.node.handle,
        description: edge.node.description,
        price: parseFloat(edge.node.priceRange.minVariantPrice.amount),
        image: edge.node.featuredImage?.url || "",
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
    const query = `
      query {
        productByHandle(handle: "${handle}") {
          id
          title
          handle
          description
          priceRange {
            minVariantPrice {
              amount
            }
          }
          featuredImage {
            url
          }
        }
      }
    `;

    try {
      const data: any = await this.request(query);
      if (!data.productByHandle) return null;

      const product = data.productByHandle;
      return {
        id: product.id,
        title: product.title,
        handle: product.handle,
        description: product.description,
        price: parseFloat(product.priceRange.minVariantPrice.amount),
        image: product.featuredImage?.url || "",
      };
    } catch (error) {
      console.error("Failed to fetch Shopify product:", error);
      return null;
    }
  }

  /**
   * Test the connection to Shopify
   */
  async testConnection(): Promise<boolean> {
    const query = `
      query {
        shop {
          name
        }
      }
    `;

    try {
      const data: any = await this.request(query);
      return !!data.shop?.name;
    } catch (error) {
      console.error("Shopify connection test failed:", error);
      return false;
    }
  }
}

export const shopifyGraphQLClient = new ShopifyGraphQLClient();
