<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Public reads use the browser Supabase client via queryOptions in src/lib/catalog.ts; why: anon RLS policies scope public data.
- Prices live in product_prices (versioned, staff/dealer-only); products table holds only public info. Why: keep dealer pricing confidential.
- Roles in user_roles with has_role/is_staff/can_manage_content helpers; why: avoid privilege escalation.
- Shared header/footer live in __root.tsx; brand colours are tokens (primary blue, accent red, navy, amber) in styles.css.

- Protected account and admin pages live under the client-only authenticated layout; all admin actions use authenticated server functions and RLS, because UI gates do not authorize data access.
- Initial admin access uses a private single-use email reservation and verified Auth email; never allow arbitrary first-user admin claims.
- Admin tables use allowlisted module schemas and paginated server reads; price edits append new immutable versions, and product removal archives records.
- Uploaded and extracted media uses CDN asset pointers; public catalogue queries explicitly filter published non-deleted records even for signed-in staff.
- Configurable staff access is resolved by can_access_module in both authenticated functions and RLS; explicit role overrides replace defaults so denied access cannot leak through direct calls.
- Runtime uploads remain private with signature checks; only published non-PDF media can be served by the public image handler after an anonymous RLS read. This preserves workspace public-bucket restrictions.
- Financial disclosures require Super Admin approval, keep source discrepancies as drafts, and retain audit versions; public reads explicitly require approved publication.
- CMS full pages use /company/$slug and shared page-cover overrides; navigation lists only published page records so editors need no source changes.
- Distributor maps use the Google Maps callback loader and persisted coordinates; never call Places from the browser or geocode on page view.
- Presentation releases are immutable approved source-document snapshots, separate from accounting review records; preserve historical/projection labels and source pages rather than treating deck values as operational ledger entries.
