import pool from "./connection.js";

async function testDB() {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("✅ Banco conectado com sucesso!", res.rows[0]);
  } catch (err) {
    console.error("❌ Erro ao conectar no banco:", err);
  }
}

testDB();
