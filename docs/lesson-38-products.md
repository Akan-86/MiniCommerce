# Lesson 38: product administration

This assignment adds an admin product catalog with multi-image upload, editing, and deletion. Product details and image URLs are stored in MongoDB; image files are stored in a public Vercel Blob store.

## Local service setup

### MongoDB Atlas

1. Create a MongoDB Atlas cluster and a database user.
2. Allow your current IP address in the cluster's network access settings.
3. Copy the application connection string and set `MONGODB_URI` in the local `.env.local` file. Include a database name such as `morrow` in the URI path.

### Vercel Blob

1. In the Vercel project, create a Blob store with **Public** access so product images can appear in the storefront.
2. Create or copy its read/write token and set `BLOB_READ_WRITE_TOKEN` in `.env.local`.

Do not commit `.env.local` or share tokens in chat. `.env.example` contains placeholders only. Restart `npm run dev` after changing environment variables.

## Product rules

- Product images accept JPG, PNG, and WebP. Each save supports up to four images and 4 MB total.
- Name, description, price, category, and images can be edited by an admin.
- Product ID, SKU, creation date, and image URLs themselves are not editable. Removing or adding an image updates the URL list.
- Deleting a product removes its managed Vercel Blob images and MongoDB document.
- Every admin page and product API request checks the Auth0 admin role on the server.
