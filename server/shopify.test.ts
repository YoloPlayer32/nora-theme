import { describe, expect, it } from "vitest";

/**
 * Test to validate Shopify Private App API credentials
 * This test checks if the Shopify API is accessible with the provided credentials
 */
describe("Shopify API Integration", () => {
  it("should validate Shopify Private App credentials", async () => {
    const apiKey = process.env.SHOPIFY_API_KEY;
    const adminToken = process.env.SHOPIFY_ADMIN_TOKEN;
    const storeName = "nora-1312265.myshopify.com";

    expect(apiKey).toBeDefined();
    expect(adminToken).toBeDefined();

    // Test basic Shopify REST API connectivity
    try {
      const response = await fetch(`https://${storeName}/admin/api/2024-01/shop.json`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": adminToken!,
        },
      });

      expect(response.ok).toBe(true);

      const data = await response.json();
      expect(data).toBeDefined();
      expect(data.shop?.name).toBeDefined();

      console.log(`✅ Shopify API Test Passed - Store: ${data.shop?.name}`);
    } catch (error) {
      console.error("❌ Shopify API Test Failed:", error);
      throw error;
    }
  });
});
