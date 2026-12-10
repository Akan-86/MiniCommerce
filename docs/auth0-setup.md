# Auth0 setup for Morrow

The app's sign-in routes are provided by the Auth0 Next.js SDK. Do not commit `.env.local` or share its secret values in chat.

## Create the application

In the Auth0 dashboard, create a **Regular Web Application** named `Morrow`. Set:

- Allowed Callback URL: `http://localhost:3000/auth/callback`
- Allowed Logout URL: `http://localhost:3000`
- Allowed Web Origin: `http://localhost:3000`

Copy the domain, client ID, and client secret into a local `.env.local` file using `.env.example` as a guide. Set `AUTH0_SECRET` to a long random value and `APP_BASE_URL` to `http://localhost:3000`.

## Enable profile editing

Enable the Auth0 My Account API for the tenant. Configure the application to request the `https://YOUR_DOMAIN/me/` audience and the `read:me:profile` and `update:me:profile` scopes. The app requests these scopes and enables DPoP when `AUTH0_DOMAIN` is configured. Use the My Account API profile policy to choose which fields are editable. Email changes require a separate verification flow; address fields are not included in this first Lesson 37 slice.

## Admin role

Create an Auth0 role named `admin`, assign it to the intended admin user, and add a Post Login Action that copies assigned roles to the namespaced ID token claim `https://morrow.store/roles`. The `/admin` layout checks this claim on the server. Until this is configured, admin access is denied by default.
