#!/usr/bin/env node

const STORE_NAME = 'nora-1312265';
const ADMIN_TOKEN = process.env.SHOPIFY_ADMIN_TOKEN || process.env.SHOPIFY_ACCESS_TOKEN;

if (!ADMIN_TOKEN) {
  console.error('❌ Error: SHOPIFY_ADMIN_TOKEN or SHOPIFY_ACCESS_TOKEN not set');
  process.exit(1);
}

async function createStorefrontToken() {
  const url = `https://${STORE_NAME}.myshopify.com/admin/api/2024-01/storefront_access_tokens.json`;

  try {
    console.log('📝 Creating Storefront Access Token...');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': ADMIN_TOKEN,
      },
      body: JSON.stringify({
        storefront_access_token: {
          title: 'NØRA Website Storefront',
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`❌ Error: ${response.status} - ${error}`);
      process.exit(1);
    }

    const data = await response.json();
    const token = data.storefront_access_token.accessToken;

    console.log('✅ Storefront Access Token created successfully!');
    console.log(`\n🔑 Token: ${token}\n`);
    console.log('📋 Add this to your .env file:');
    console.log(`VITE_SHOPIFY_STOREFRONT_TOKEN=${token}`);

    return token;
  } catch (error) {
    console.error('❌ Failed to create Storefront Access Token:', error);
    process.exit(1);
  }
}

createStorefrontToken();
