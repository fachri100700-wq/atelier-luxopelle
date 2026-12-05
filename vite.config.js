import { defineConfig } from 'vite';

// Configure all three HTML pages as build entry points.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        animalFeed: 'animal-feed.html',
        industrialMachinery: 'industrial-machinery.html',
      },
    },
  },
  server: {
    allowedHosts: [
      '.trycloudflare.com'
    ]
  }
});
