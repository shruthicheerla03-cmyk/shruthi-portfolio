# Shruthi Cheerla — Developer Portfolio

A responsive dark-themed React portfolio built with Vite.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Extract this project folder.
3. Open the folder in VS Code.
4. Open the terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Personalize before publishing

Open `src/main.jsx` and update the `profile` object:
- `email`
- `github`
- `linkedin`

Also replace the visible `YOUR_GITHUB` and `YOUR_LINKEDIN` labels in the contact section.

Review project descriptions and add public GitHub/live-demo links where available. Add a PDF resume to `public/` and add a resume download link if you want one.

## Build for deployment

```bash
npm run build
```

The production-ready website is generated in the `dist/` folder. You can deploy it using Vercel, Netlify, or GitHub Pages.
