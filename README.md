# Software Engineer & Web Developer Portfolio

A responsive React + Vite portfolio with a warm beige, cream and brown editorial style inspired by the reference cover image.

## 1. Requirements
- Node.js (LTS version)
- npm
- VS Code (recommended)

## 2. Open the project
Extract the ZIP file, then open the `soft-engineer-portfolio` folder in VS Code.

## 3. Install dependencies
Open the VS Code terminal and run:

```bash
npm install
```

## 4. Start the website
Run:

```bash
npm run dev
```

Vite will show a local address, usually `http://localhost:5173`. Hold Ctrl and click the address, or copy it into your browser.

## 5. Build for deployment
Run:

```bash
npm run build
```

The production website will be created in the `dist` folder.

## 6. Personalize before publishing
Open `src/App.jsx` and update:
- The J. wordmark if you want different initials.
- The email address `your-email@example.com` in the contact link and `handleContact` function.
- The GitHub and LinkedIn links.
- Each project's GitHub link in the `projects` array.
- Project descriptions and technologies to match what you actually built.

## 7. Publish with Vercel
1. Push the project to a GitHub repository.
2. Sign in to Vercel and import that repository.
3. Keep the framework preset as **Vite**.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy.

## Notes
- The project preview artwork is made with CSS, so you do not need to download extra images.
- The contact form opens the visitor's default email application. It is not a server-backed form.
- The project buttons currently use placeholder GitHub links. Replace them with your real repository or live-demo URLs.
