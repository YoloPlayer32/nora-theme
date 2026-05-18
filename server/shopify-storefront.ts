/**
 * Shopify Storefront GraphQL API Client
 * 
 * This client uses the public Storefront API which doesn't require authentication
 * for product queries. Perfect for headless storefronts!
 */

const STORE_NAME = 'nora-1312265';
const STOREFRONT_API_VERSION = '2024-01';

// Public endpoint - no authentication needed for product queries
const STOREFRONT_ENDPOINT = `https://${STORE_NAME}.myshopify.com/api/${STOREFRONT_API_VERSION}/graphql.json`;

interface GraphQLQuery {
  query: string;
  variables?: Record<string, any>;
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

/**
 * Execute a GraphQL query against the Shopify Storefront API
 */
export async function executeStorefrontQuery<T = any>(
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  try {
    const response = await fetch(STOREFRONT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // No authentication header needed for public queries
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: GraphQLResponse<T> = await response.json();

    if (result.errors) {
      throw new Error(`GraphQL error: ${result.errors.map(e => e.message).join(', ')}`);
    }

    return result.data as T;
  } catch (error) {
    console.error('Storefront API error:', error);
    throw error;
  }
}

/**
 * Get all products from Shopify
 */
export async function getProducts() {
  const query = `
    query {
      products(first: 100) {
        edges {
          node {
            id
            title
            description
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                  availableForSale
                }
              }
            }
          }
        }
      }
    }
  `;

  const result = await executeStorefrontQuery(query);
  return result;
}

/**
 * Create a checkout
 */
export async function createCheckout(lineItems: Array<{ variantId: string; quantity: number }>) {
  const query = `
    mutation CreateCheckout($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          id
          webUrl
          lineItems(first: 10) {
            edges {
              node {
                id
                title
                quantity
                variant {
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
        checkoutUserErrors {
          message
          field
        }
      }
    }
  `;

  const variables = {
    input: {
      lineItems: lineItems.map(item => ({
        variantId: item.variantId,
        quantity: item.quantity,
      })),
    },
  };

  const result = await executeStorefrontQuery(query, variables);
  return result;
}

/**
 * Get checkout details
 */
export async function getCheckout(checkoutId: string) {
  const query = `
    query GetCheckout($id: ID!) {
      checkout(id: $id) {
        id
        webUrl
        lineItems(first: 10) {
          edges {
            node {
              id
              title
              quantity
              variant {
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
        subtotalPrice {
          amount
          currencyCode
        }
        totalPrice {
          amount
          currencyCode
        }
      }
    }
  `;

  const variables = { id: checkoutId };
  const result = await executeStorefrontQuery(query, variables);
  return result;
}
