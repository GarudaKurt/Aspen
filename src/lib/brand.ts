/** Public brand identity. Deployment/storage identifiers are managed separately. */
export const BRAND = {
  fullName: "Ameliea",
  displayName: "Ameliea",
  domain: "ameliea.com",
  siteUrl: "https://ameliea.com",
} as const;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || BRAND.siteUrl).replace(/\/$/, "");
