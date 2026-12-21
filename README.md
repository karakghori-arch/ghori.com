# Karak Ghori

Customer menu, online order requests, and a staff order desk for Karak Ghori.

## Build and preview

- Run `npm run build` to generate the static site in `build/`.
- Serve `build/` with any static web host. The customer app is at `/` and the staff desk is at `/staff/`.
- GitHub Actions deploys the site to GitHub Pages when changes are pushed to `main`.
- The Pages monitor checks customer and staff routes hourly. Review the Actions tab for monitor failures.
- Staff can choose a local MP3 in the staff order desk for new-order alerts. The file is stored in that browser only (maximum 10 MB), so each staff device can choose its own sound.

## Online order setup

The browser app sends order requests to the Supabase REST API configured in `cloud-config.js`. Set the correct Supabase project URL and a public publishable/anon key, and apply the required orders schema and access policies. Never put a Supabase service-role key in client-side code. Staff accounts must be provisioned and authorized in the staff membership table.

The staff desk prepares WhatsApp messages for customer order updates. Staff must review and tap Send in WhatsApp; automatic messaging requires WhatsApp Business API credentials and approved templates.

## ghori.com DNS follow-up

In WorldNIC, publish the GitHub ownership proof and point the apex to GitHub Pages:

- TXT host: `_github-pages-challenge-karakghori-arch`; value: `bf5397a33818c60084dec7dfdcb669`.
- Apex host (`@`) A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
- Remove conflicting apex A records, including the old `166.62.76.160` address.

The domain workflow checks these records hourly and configures/deploys the custom domain once the exact TXT value and all four A records are publicly visible.
