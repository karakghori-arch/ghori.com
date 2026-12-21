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
