import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        a."assignment_id",
        a."user_id",
        a."project_id",
        a."role_id",
        a."assigned_hours",
        u."full_name" AS usuario,
        p."project_name" AS proyecto,
        r."role_name" AS rol
      FROM "assignment" a
      JOIN "user" u ON a."user_id" = u."user_id"
      JOIN "project" p ON a."project_id" = p."project_id"
      JOIN "role" r ON a."role_id" = r."role_id"
      ORDER BY a."assignment_id"
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener asignaciones" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { assignment_id, user_id, project_id, role_id, assigned_hours } = req.body;
    const result = await pool.query(
      'INSERT INTO "assignment" ("assignment_id", "user_id", "project_id", "role_id", "assigned_hours") VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [assignment_id, user_id, project_id, role_id, assigned_hours]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear asignación" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, project_id, role_id, assigned_hours } = req.body;
    const result = await pool.query(
      'UPDATE "assignment" SET "user_id" = $1, "project_id" = $2, "role_id" = $3, "assigned_hours" = $4 WHERE "assignment_id" = $5 RETURNING *',
      [user_id, project_id, role_id, assigned_hours, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: "Asignación no encontrada" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar asignación" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM "assignment" WHERE "assignment_id" = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: "Asignación no encontrada" });
    res.json({ msg: "Asignación eliminada correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar asignación" });
  }
});

export default router;
