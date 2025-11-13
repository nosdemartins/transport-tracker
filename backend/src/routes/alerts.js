import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "segredo_super_seguro";

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = [
    { id: 1, username: "admin", password: "123456" },
    { id: 2, username: "motorista", password: "abc123" },
  ];

  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Usuário ou senha inválidos" });

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: "1h" });
  res.json({ message: "Login bem-sucedido!", token });
});

export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Token não fornecido" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Token inválido ou expirado" });
  }
}

export default router;
