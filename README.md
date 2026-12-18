# Smart Ultra Communications — Website

Static website for **Smart Ultra Communications (Pvt) Ltd (SUC)**, Rawalpindi: VHF/UHF & HF radio, networking, CCTV, computers, telephony and repair services.

Built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live: https://smart-ultra-communications.alchemifyspace.com

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview
```

## Edit content

All company details (phones, address, offices, services, brands, customers) live in `src/data/site.ts`.

## Deploy

Every push to `main` builds the site and publishes `dist/` to the `gh-pages` branch (`.github/workflows/deploy.yml`).
In the repo settings, set **Pages → Source** to **Deploy from a branch → gh-pages / (root)**. The custom domain comes from `public/CNAME`.
