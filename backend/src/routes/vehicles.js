import express from "express";
import pool from "../db.js";
import { io } from "../socket.js"; // importa o socket corretamente

const router = express.Router();

// Rota POST para atualizar localização
router.post("/update", async (req, res) => {
  try {
    const { vehicleId, lat, lng } = req.body;

    if (!vehicleId || !lat || !lng) {
      return res.status(400).json({ error: "Campos obrigatórios: vehicleId, lat, lng." });
    }

    // Salva no banco
    await pool.query(
      "INSERT INTO locations (shipment_id, latitude, longitude, speed, timestamp) VALUES ($1, $2, $3, $4, NOW())",
      [vehicleId, lat, lng, 0]
    );

    console.log(`📦 Localização salva no banco: ${vehicleId} -> ${lat}, ${lng}`);

    // Envia evento para o frontend via Socket.IO
    io.emit("location_update", { vehicleId, lat, lng });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("❌ Erro ao salvar localização:", error.message);
    return res.status(500).json({ error: "Erro ao salvar no banco" });
  }
});

// Rota GET para listar todas as localizações
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM locations ORDER BY timestamp DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("❌ Erro ao buscar localizações:", error.message);
    res.status(500).json({ error: "Erro ao buscar no banco" });
  }
});

export default router;
