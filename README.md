# Aurora Foundation Website Demo Skeleton

This repository contains a responsive, multi-page frontend demo draft for a 501(c)(3) non-profit foundation website.

## Included in this draft

- Full-screen homepage hero with placeholder background video.
- Interactive hand-drawn-style map section:
  - Hover any location pin to preview a short introduction.
  - Click to navigate to the related program page section.
- Multi-page information architecture:
  - Home
  - Membership (login flow placeholder)
  - Donate (multi-channel transaction placeholder)
  - Media (asset management placeholder)
  - Programs (map destination pages)
- Trilingual language switching (English / Spanish / Chinese).
- Responsive layout for desktop, tablet, and mobile.

## Run locally

This is a static site, so any simple web server works:

```bash
cd /workspace
python3 -m http.server 8080
```

Then open:

`http://localhost:8080/index.html`

## Next build phase suggestions

1. Add authentication (e.g., NextAuth/Auth0/Supabase Auth).
2. Integrate payments (Stripe + ACH provider).
3. Connect media storage (S3/Cloudinary) and role-based upload permissions.
4. Add CMS-backed multilingual content model.
5. Replace placeholder media with final brand assets.
