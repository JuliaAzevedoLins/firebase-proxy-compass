import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 10000;

// URL original do Firestore
const FIRESTORE_URL = "https://firestore.googleapis.com/v1/projects/compass-d89ed/databases/(default)/documents/interviews?key=AIzaSyBHOOLHgbOm8GcAf2_Diqw84XCgVECcdzo";

// Endpoint principal
app.get("/", async (req, res) => {
  try {
    const response = await fetch(FIRESTORE_URL);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao acessar Firestore", details: err.message });
  }
});

// Inicia servidor
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
