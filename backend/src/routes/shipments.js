// backend/src/routes/shipments.js
import express from "express";
import { verifyToken } from "../auth.js"; // importa apenas uma vez
import pool from "../db.js";

const router = express.Router();

// Listar todos os shipments (protegido)
router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM shipments ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("❌ Erro ao listar shipments:", error.message);
    res.status(500).json({ error: "Erro ao listar envios" });
  }
});

// Criar um novo shipment (protegido)
router.post("/", verifyToken, async (req, res) => {
  try {
    const { client_name, cpf, tracking_code, address } = req.body;

    if (!client_name || !cpf || !tracking_code || !address) {
      return res.status(400).json({ error: "Campos obrigatórios ausentes" });
    }

    const query = `
      INSERT INTO shipments (client_name, cpf, tracking_code, address)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [client_name, cpf, tracking_code, address];
    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("❌ Erro ao criar shipment:", error.message);
    res.status(500).json({ error: "Erro ao cadastrar envio" });
  }
});

// Buscar shipment por tracking_code
router.get("/:code", verifyToken, async (req, res) => {
  try {
    const { code } = req.params;
    const result = await pool.query(
      "SELECT * FROM shipments WHERE tracking_code = $1",
      [code]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Envio não encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("❌ Erro ao buscar shipment:", error.message);
    res.status(500).json({ error: "Erro ao buscar envio" });
  }
});

export default router;
