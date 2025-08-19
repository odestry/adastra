import { defineConfig } from 'vite'
import adastra from 'adastra-plugin'

export default defineConfig({
  plugins: [adastra()],
  server: {
    cors: {
      origin: [
        'https://*.myshopify.com',
        'https://*.shopify.com',
        'https://admin.shopify.com',
        'https://*.shopifycdn.com'
      ],
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
    }
  }
})
