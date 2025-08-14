// Simple Express + Mongo backend for contact form
// Deploy this separately (Render/Railway/Heroku). GitHub Pages only hosts the frontend.

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', MessageSchema);

app.get('/', (_req, res) => {
  res.json({ ok: true, service: 'Portfolio API', status: 'running' });
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ ok: false, error: 'Missing fields' });
    }
    const doc = await Message.create({ name, email, subject, message });
    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

async function start() {
  const mongo = process.env.MONGODB_URI;
  const port = process.env.PORT || 8080;
  if (!mongo) {
    console.error('Missing MONGODB_URI in .env');
    process.exit(1);
  }
  await mongoose.connect(mongo);
  app.listen(port, () => console.log('API on :' + port));
}
start();
