import express from "express";
import cors from "cors";
import "dotenv/config";

import rolesRoutes from "./routes/roles.js";
import usersRoutes from "./routes/users.js";
import projectsRoutes from "./routes/projects.js";
import assignmentsRoutes from "./routes/assignments.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensaje: "🚀 API activa y conectada a Neon" });
});

app.use("/api/roles", rolesRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/assignments", assignmentsRoutes);

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
