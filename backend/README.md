# Portfolio Backend (Express + MongoDB)

This is an optional backend for the contact form. GitHub Pages cannot host Node servers,
so deploy this backend on a service like **Render**, **Railway**, or **Fly.io**.

## Quick Start (Render)
1. Create a new **Web Service** on Render, connect your GitHub repository and select the `backend/` folder as the root.
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Add Environment Variable `MONGODB_URI=...` (from MongoDB Atlas) and optionally `PORT=8080`.
5. After deploy, copy your service URL (e.g. `https://portfolio-api.onrender.com`).

## Frontend hook-up
Open `frontend/main.js` and set:
```js
const BACKEND_URL = 'https://your-render-url.onrender.com';
```
The contact form will post to `${BACKEND_URL}/api/contact`.

