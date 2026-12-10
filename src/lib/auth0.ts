import { Auth0Client } from "@auth0/nextjs-auth0/server";

const domain = process.env.AUTH0_DOMAIN;
const isConfigured = Boolean(
  domain &&
    process.env.AUTH0_CLIENT_ID &&
    process.env.AUTH0_CLIENT_SECRET &&
    process.env.AUTH0_SECRET,
);

export const auth0 = isConfigured
  ? new Auth0Client({
      authorizationParameters: {
        audience: `https://${domain}/me/`,
        scope: "openid profile email read:me:profile update:me:profile",
      },
      useDPoP: true,
    })
  : null;
