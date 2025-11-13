const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;
// IMPORTANTE: Em plataformas como Vercel/Render, o sistema de arquivos é temporário.
// Para produção real, você usaria um banco de dados como Supabase, Firebase ou MongoDB.
// Mas para começar, este método com arquivos funciona bem.
const DATA_DIR = path.join('/tmp', 'data'); // Usar /tmp para compatibilidade com Vercel/Render

app.use(cors());
app.use(express.json({ limit: '5mb' }));

const ensureDataDir = async () => {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
  }
};

const getFilePath = (email) => {
  const sanitizedEmail = email.replace(/[^a-z0-9._-]/gi, '_');
  return path.join(DATA_DIR, `${sanitizedEmail}.json`);
};

app.get('/api/data', async (req, res) => {
  // ... (resto da função GET que eu já te passei)
});

app.post('/api/data', async (req, res) => {
  // ... (resto da função POST que eu já te passei)
});

app.listen(PORT, async () => {
  await ensureDataDir();
  console.log(`Servidor de dados rodando na porta ${PORT}`);
});