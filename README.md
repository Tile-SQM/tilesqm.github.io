# Tile Calculator

This is a simple static website that calculates the number of tiles and boxes required for a tiling project. It consists of three files:

- `index.html` – the markup
- `styles.css` – the styles
- `script.js` – the calculation logic

## Running locally

You have a couple of easy ways to run the site on your machine:

### 1. Using the provided Node server

1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Open a terminal in this folder (`d:\TILE WEBSITE`).
3. Run `npm install` to install dependencies (Express and nodemon).
4. Start the server with:
   ```sh
   npm start
   ```
   or during development:
   ```sh
   npm run dev
   ```
5. Open your browser to `http://localhost:3000`.

The server just serves the static files at the root, so you can refresh the page after editing any file.

### 2. Quick built-in HTTP server (no Node required)

If you already have Python installed, run this in the project directory:

```sh
python -m http.server 8000
```

Then browse to `http://localhost:8000`.

You can also use the `http-server` npm package:

```sh
npx http-server . -c-1
```

### 3. VS Code Live Server

If you have the **Live Server** extension, open `index.html` in the editor and click **Go Live**. That will launch `http://127.0.0.1:5500/`.

## Deploying to the web

To make the site accessible over the internet, choose one of these static hosting options:

* **GitHub Pages** – create a new repository, push these files, and enable Pages on the `main` branch. The site will be available at `https://<your‑username>.github.io/<repo>`.
* **Netlify / Vercel / Surge** – drag the folder or connect your Git repo; they handle TLS and a custom domain.
* **Your own server or VPS** – copy the files to `/var/www/...` and configure nginx/Apache. You can also run `server.js` on a Node host.

All of these methods use the same files; no additional build step is required.

## Next steps

- Add tile data dynamically from a backend or JSON file.
- Enhance the calculation with waste percentages, grout width, etc.
- Add a domain name and SSL once you publish the site.

---

Feel free to adapt or extend the project however you like!