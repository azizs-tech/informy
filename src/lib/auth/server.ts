import { createNeonAuth } from "@neon/auth/next/server";

const configuredBaseUrl = process.env.NEON_AUTH_BASE_URL;
const configuredCookieSecret = process.env.NEON_AUTH_COOKIE_SECRET;

export const isAuthConfigured = Boolean(configuredBaseUrl && configuredCookieSecret);

// Placeholders allow CI to compile before deployment secrets are configured.
// All request entry points check isAuthConfigured before using the client.
export const auth = createNeonAuth({
  baseUrl: configuredBaseUrl ?? "https://not-configured.invalid/neondb/auth",
  cookies: {
    secret: configuredCookieSecret ?? "build-only-placeholder-secret-not-for-runtime",
  },
});