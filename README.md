# Morrow

Morrow is the storefront brand for this learning project. The code repository is named MiniCommerce. Work is being built in small steps around the Lesson 37 requirements: sign up and sign in, reusable components and theming, protected user and admin routes, and profile settings.

## Start locally

1. Install Node.js 22.13 or newer and npm.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local` and add the Auth0 application values. See [Auth0 setup](docs/auth0-setup.md).
4. Start the app with `npm run dev` and open `http://localhost:3000`.

Auth0 credentials are needed for sign-in to work. Later PRD features such as the product database, cart, payments, and uploads are intentionally outside this first Lesson 37 slice.
