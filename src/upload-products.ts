
import { products } from './app/pages/products-card/dummyData';

const API_URL = 'https://api.mockapi.com/products';
const API_KEY = 'f089d6c57aad4c61821c00ca3d6f6db4';

async function uploadProducts() {
  // Get existing products
  const getResponse = await fetch(API_URL, {
    headers: {
      'x-api-key': API_KEY
    }
  });

  if (!getResponse.ok) {
    throw new Error('Failed to get products');
  }
const result = await getResponse.json();
const existingProducts = result.data;

  for (const product of products) {
    // Check if product already exists
    const exists = existingProducts.some(
      (item: any) => item.name === product.name
    );

    if (exists) {
      console.log(`Skipped: ${product.name}`);
      continue;
    }

    // Add new product
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      },
      body: JSON.stringify(product)
    });

    if (response.ok) {
      console.log(`Added: ${product.name}`);
    } else {
      console.log(`Failed: ${product.name}`, await response.text());
    }
  }
}

uploadProducts().catch(console.error);
