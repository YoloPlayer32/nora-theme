import { describe, it, expect, vi } from 'vitest';
import { executeStorefrontQuery, getProducts } from './shopify-storefront';

describe('Shopify Storefront API', () => {
  it('should execute a GraphQL query', async () => {
    const query = `
      query {
        shop {
          name
        }
      }
    `;

    try {
      const result = await executeStorefrontQuery(query);
      console.log('✅ Storefront API response:', result);
      expect(result).toBeDefined();
    } catch (error) {
      console.error('❌ Storefront API error:', error);
      throw error;
    }
  });

  it('should get products from Shopify', async () => {
    try {
      const result = await getProducts();
      console.log('✅ Products fetched:', result);
      expect(result).toBeDefined();
    } catch (error) {
      console.error('❌ Failed to fetch products:', error);
      throw error;
    }
  });
});
