# Ameliea branding and deployment

- Full product name: **Ameliea**.
- Display name in the application, page titles, email text, and logo labels: **Ameliea**.
- Public domain: **ameliea.com**; canonical origin: **https://ameliea.com**.
- Keep the existing paw-and-location symbol, green palette, and UI layout.
- Public identity constants live in `src/lib/brand.ts`. The separate admin application uses the same names in its own brand configuration.

## Deployment steps

The code changes do not register a domain, change DNS, or update hosted service settings.

1. Connect `ameliea.com` to the public deployment and complete its DNS and HTTPS setup before routing production traffic there. Configure a redirect from the previous public origin once the new domain works.
2. Set `NEXT_PUBLIC_SITE_URL=https://ameliea.com` in the production environment and rebuild/redeploy. The code uses this origin by default for metadata, sitemap, and robots; environment overrides remain supported for other environments. Do not copy secrets into documentation.
3. In the existing Supabase project, set the public Site URL to `https://ameliea.com` and allow `https://ameliea.com/callback`. Keep the local callback and the separately deployed admin callback allowlisted where needed. Continue using the same Supabase project and OAuth provider callback; changing the website's brand does not change the Supabase project hostname.
4. Update Supabase email subjects, template text, and the SMTP sender display name to **Ameliea**. Preserve the existing Supabase verification tokens, template variables, and callback links. Email templates hosted in the Supabase Dashboard are not edited by repository changes. The admin invitation email examples in the admin authentication guide now use Ameliea.
5. Add `https://ameliea.com` to the private staging bucket's CORS allowed origins, keeping any still-active deployment and local origins during the transition. Do not make staging or receipt buckets public.
6. The admin app retains its separate `ADMIN_SITE_URL`. Set it to that application's actual deployed origin; do not point admin invitation callbacks at the customer app. No admin subdomain is assumed by this rebrand.
7. Review external OAuth consent-screen names, SMTP/provider settings, and hosting project labels for the new display name. These settings are outside the repository.

## Compatibility identifiers retained intentionally

These are technical identifiers, not visible branding. Renaming them without migrating the corresponding services or persisted values would break existing installations.

| Identifier | Reason retained |
| --- | --- |
| Jenkins agent `aspen-agent`, credential ID `Aspen`, GitHub repository `GarudaKurt/Aspen` | The pipeline must still locate the existing worker, credentials, and repository. |
| Container image repository `aspen` | Jenkins, GitHub Actions, Compose, and deployment commands must use the same existing registry image. |
| `aspen-listing-draft` and `aspen-listing-draft-owner` | Preserve saved onboarding drafts and their owner binding on the current origin. Browser storage is origin-specific and does not automatically move to the new domain. |
| `aspen-photo-ticket-v1` | Preserve the signing context for upload tickets; branding must not invalidate in-flight uploads. |
| Admin invitation cookie `aspen-admin-invitation` | Preserve active invitation flows on the current admin origin. |
| Existing R2 buckets, Supabase project IDs, and local checkout paths | They identify deployed resources or files, not the customer-facing brand. Keep environment values pointing at the existing resources. |

Authentication cookies and browser drafts do not transfer automatically between unrelated domains. Users may need to sign in again on the new domain. No database tables, stored business identities, existing image URLs, or approval rules are renamed.

All remaining old-name references in tracked source are limited to the compatibility identifiers above and their documentation/tests. No change to those identifiers is needed to display Ameliea throughout the application.
