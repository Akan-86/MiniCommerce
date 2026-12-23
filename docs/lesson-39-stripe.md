# Lesson 39: Stripe and cart

## Local setup

1. Complete the [Lesson 38 setup](lesson-38-products.md) and [Auth0 setup](auth0-setup.md).
2. Open the [Stripe Dashboard](https://dashboard.stripe.com/apikeys) in test mode and copy the test secret key into `STRIPE_SECRET_KEY` in `.env.local`.
3. Restart `npm run dev`. The example store uses USD.

Keep the key in your local environment. The example file contains a placeholder.

## Product management

Create or edit a product in `/admin/products`. Its Stripe product and price IDs are stored with the MongoDB record. Changing the amount creates a replacement Stripe price and archives the previous one. Deleting a product archives its current Stripe price and product.

Products created before Lesson 39 need to be synced. Use **Sync existing products to Stripe** in the admin product list after configuring Stripe.

## Checkout

Open `/shop`, add products to the cart, and open `/cart`. Adjust quantities and select **Checkout with Stripe**. Stripe hosts the payment page. For a simulated payment in test mode, use `4242 4242 4242 4242` with a future expiry date and any three digit CVC. See [Stripe testing](https://docs.stripe.com/testing#use-test-cards).

Open `/checkout/test-guide` for the success, decline, and cancellation scenarios. This lesson accepts Stripe test keys only. A declined payment stays on Stripe Checkout, and canceling returns to the cart.

This lesson shows the Checkout return status. Order fulfillment and order history are outside this lesson.
