import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/profiles', (_req, res) => res.json([]));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Dashly backend running on ${PORT}`);
});
