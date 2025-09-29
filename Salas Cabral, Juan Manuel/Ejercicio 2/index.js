import express from "express";
import baseDatos from "./config/baseDatos.js";
import {
  v_tipoTarea,
  v_id,
  validarErrores,
  queryCompletado,
} from "./middleware/validaciones.js";
import { query } from "express-validator";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola mundo");
});

app.get("/tareas", queryCompletado, async (req, res) => {
  const { estado } = req.query;
  let sql = "SELECT * FROM tareas";
  let params = [];
  if (typeof estado !== "undefined") {
    sql += " WHERE estado = ?";
    params.push(estado);
  }

  const [rows] = await baseDatos.execute(sql, params);
  const cambiarvalor = rows.map((tarea) => ({
    ...tarea,
    estado: Boolean(tarea.estado),
  }));
  res.json({ success: true, data: cambiarvalor });
});

app.post("/tarea", v_tipoTarea, validarErrores, async (req, res) => {
  const { tipo_tarea } = req.body;
  const sqlCheck = "SELECT * FROM tareas WHERE tipo_tarea = ?";
  const [existingRows] = await baseDatos.execute(sqlCheck, [tipo_tarea]);
  if (existingRows.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Tarea existente",
    });
  }
  const sql = "INSERT INTO tareas (tipo_tarea) VALUES (?)";
  const [result] = await baseDatos.execute(sql, [tipo_tarea]);
  res.status(201).json({
    success: true,
    data: { id: result.insertId, tipo_tarea },
  });
});

app.get("/tarea/:id", v_id, validarErrores, async (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM tareas WHERE idtareas= ?";
  const [rows] = await baseDatos.execute(sql, [id]);
  if (rows.length === 0) {
    return res.status(404).json({ success: false, message: "No encontrado" });
  }
  const tarea = { ...rows[0], estado: Boolean(rows[0].estado) };
  res.json({ success: true, data: tarea });
});

app.put("/tarea/:id", v_id, validarErrores, async (req, res) => {
  const id = parseInt(req.params.id);
  const estado = req.body.estado;
  console.log(estado);
  const sqlUpdate = "UPDATE tareas SET estado = ? WHERE idtareas = ?";
  const [rows] = await baseDatos.execute(sqlUpdate, [estado, id]);
  console.log(rows);
  if (rows.affectedRows === 0) {
    return res.status(404).json({ success: false, message: "No encontrado" });
  }
  res.json({
    success: true,
    message: "Tarea actualizada",
  });
});

app.delete("/tarea/:id", v_id, validarErrores, async (req, res) => {
  const id = parseInt(req.params.id);
  const sqlDelete = "DELETE FROM tareas WHERE idtareas = ?";
  const [result] = await baseDatos.execute(sqlDelete, [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: "No encontrado" });
  }
  res.json({ success: true, message: "Tarea eliminada" });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
