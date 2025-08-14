# Gokul — Portfolio (MERN + GitHub Pages)

Static portfolio front-end + optional Express/Mongo backend for contact. Two top-level folders only:

```
frontend/   ← static site (GitHub Pages deploys this folder)
backend/    ← optional Express + MongoDB API for the contact form
```

## 🚀 One‑click Deploy (Frontend on GitHub Pages)

1. **Create repo on GitHub** and push this project.
2. Go to **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. Push to `main` (or click **Run workflow**) — the included workflow `.github/workflows/pages.yml`
   publishes everything in `frontend/` to GitHub Pages automatically.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

> If you prefer the root URL `https://<your-username>.github.io/`, create a repo named `<your-username>.github.io`
> and keep the same structure. The workflow still deploys `frontend/`.

## ✉️ Optional Backend (Contact Form)

- GitHub Pages is **static**; it can’t run Node servers. If you want the contact form to store messages:
  1. Deploy `backend/` to **Render** or **Railway**.
  2. Create a **MongoDB Atlas** cluster, get the connection string, and set `MONGODB_URI`.
  3. After deploy, edit `frontend/main.js` and set `BACKEND_URL` to your API’s URL.

## 🧩 Customize

- Replace text, links, and project cards in `frontend/index.html`.
- Tweak the look in `frontend/styles.css`.
- Put your **resume** as `frontend/assets/resume.pdf` (or change the link in `index.html`).

## 🧱 Dev notes

- No bundlers, no frameworks — pure **HTML/CSS/vanilla JS** for fast Pages hosting.
- Fully responsive; minimal JS just for UX niceties and the contact form.
- Keeps your preference of **two top-level folders** and **few subfolders**.

## 📄 License

MIT
