import express from "express";
import cors from "cors";
import http from "http";
import dotenv from "dotenv";
import { initSocket } from "./socket.js";

import alertsRouter from "./routes/alerts.js";
import authRouter, { verifyToken } from "./auth.js";
import vehiclesRouter from "./routes/vehicles.js";
import shipmentsRouter from "./routes/shipments.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = initSocket(server); // inicializa o socket e exporta ele

app.use(cors());
app.use(express.json());

app.use("/auth", authRouter);
app.use("/alerts", alertsRouter);
app.use("/vehicles", vehiclesRouter);
app.use("/shipments", shipmentsRouter);

app.get("/", (req, res) => res.send("🚚 API de Rastreamento Online funcionando!"));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`✅ Backend rodando na porta ${PORT}`));
