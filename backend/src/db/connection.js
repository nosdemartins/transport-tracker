import pkg from "pg";
import dotenv from "dotenv";

dotenv.config({ path: "C:/transport-tracker/backend/.env" }); // caminho absoluto, pra garantir

const { Pool } = pkg;

console.log("🧩 Senha recebida:", typeof process.env.DATABASE_PASSWORD, process.env.DATABASE_PASSWORD);

const pool = new Pool({
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  database: process.env.DATABASE_NAME,
});

pool.connect()
  .then(() => console.log("✅ Conectado ao PostgreSQL com sucesso!"))
  .catch(err => console.error("❌ Erro ao conectar ao banco:", err));

export default pool;
