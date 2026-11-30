import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM "role" ORDER BY "role_id"');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener roles" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { role_id, role_name, role_description } = req.body;
    const result = await pool.query(
      'INSERT INTO "role" ("role_id", "role_name", "role_description") VALUES ($1, $2, $3) RETURNING *',
      [role_id, role_name, role_description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear rol" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { role_name, role_description } = req.body;
    const result = await pool.query(
      'UPDATE "role" SET "role_name" = $1, "role_description" = $2 WHERE "role_id" = $3 RETURNING *',
      [role_name, role_description, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: "Rol no encontrado" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar rol" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM "role" WHERE "role_id" = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: "Rol no encontrado" });
    res.json({ msg: "Rol eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar rol" });
  }
});

export default router;
