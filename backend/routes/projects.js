import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM "project" ORDER BY "project_id"');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener proyectos" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { project_id, project_name } = req.body;
    const result = await pool.query(
      'INSERT INTO "project" ("project_id", "project_name") VALUES ($1, $2) RETURNING *',
      [project_id, project_name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear proyecto" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { project_name } = req.body;
    const result = await pool.query(
      'UPDATE "project" SET "project_name" = $1 WHERE "project_id" = $2 RETURNING *',
      [project_name, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: "Proyecto no encontrado" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar proyecto" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM "project" WHERE "project_id" = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: "Proyecto no encontrado" });
    res.json({ msg: "Proyecto eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar proyecto" });
  }
});

export default router;
