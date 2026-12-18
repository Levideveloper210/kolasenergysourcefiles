# KOLAS ENERGY TECHNOLOGY

Premium solar and power equipment website with a product catalogue and WhatsApp-powered enquiry experience. Four pages: Home, Shop, About & Gallery, and Contact.

## Install
```bash
npm install
```

## Run locally
```bash
npm run dev
```

## Production build
```bash
npm run build
```

## Upload to GitHub
1. Create a new GitHub repository.
2. Upload the CONTENTS of this folder, so `package.json` is in the repository root. Do not upload the outer folder as the root.
3. Commit the files.

## Deploy on Vercel
1. Import the GitHub repository in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy.

## Future updates
- Products: edit `src/data/products.js`. Replace sample listings only with confirmed names, images, prices, specifications and availability.
- Gallery: put images in `public/gallery/`.
- Your four supplied photos must use these exact file names:
  - `user-power-tank.png` (Power Tank and Power Go boxes)
  - `user-laptop-power-bank.png` (laptop power bank between two laptops)
  - `user-installed-unit.png` (installed white unit)
  - `user-store-panels.png` (store interior with panels)
- Until those files are added, the site automatically shows the extra gallery images instead of broken images.
- Business details and page text: edit `src/App.jsx`.
- SEO title and description: edit `index.html`.

## Business information still needed
Confirmed product names, brands, prices, capacities, specifications, compatibility, stock, warranties, delivery policy and opening hours.
