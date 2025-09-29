import express from "express";
import baseDatos from "./config/baseDatos.js";

import {
  v_Alumno,
  v_Id,
  v_Inscripcion,
  v_Notas,
  v_Validaciones,
  v_Materia,
} from "./middlewares/validaciones.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola mundo");
});

//Alumnos

//obtenre todos los alumnos
app.get("/alumnos/", async (req, res) => {
  const sql =
    "SELECT am.id AS inscripcion_id, a.id AS alumno_id, a.nombre AS alumno, m.nombre_materia AS materia, am.nota_1, am.nota_2, am.nota_3 FROM alumno_materia am JOIN alumnos a ON am.alumno_id = a.id JOIN materia m ON am.materia_id = m.id";
  const [rows] = await baseDatos.execute(sql);

  res.json({
    success: true,
    data: rows,
  });
});

// obtenre un alumno por su id
app.get("/alumnos/:id", v_Id, v_Validaciones, async (req, res) => {
  const id = Number(req.params.id);
  const sql =
    "SELECT am.id AS inscripcion_id, a.id AS alumno_id, a.nombre AS alumno, m.nombre AS materia, am.nota_1, am.nota_2, am.nota_3 FROM alumno_materia am JOIN alumnos a ON am.alumno_id = a.id JOIN materia m ON am.materia_id = m.id WHERE a.id = ?";
  const [rows] = await baseDatos.execute(sql, [id]);

  if (rows.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el alumno",
    });
  }

  res.json({
    success: true,
    data: rows[0],
  });
});

// cargar un nuevo alumno
app.post("/alumnos/", v_Alumno, v_Validaciones, async (req, res) => {
  const { nombre } = req.body;
  const sql = "INSERT INTO alumnos (nombre) VALUES (?)";
  const [result] = await baseDatos.execute(sql, [nombre]);

  res.json({
    success: true,
    data: {
      id: result.insertId,
      nombre,
    },
  });
});

// inscribir un alumno a una materia con sus notas
app.post(
  "/alumnos/inscripcion",
  v_Inscripcion,
  v_Validaciones,
  async (req, res) => {
    const { alumnoId, materiaId, nota_1, nota_2, nota_3 } = req.body;
    const sql =
      "INSERT INTO alumno_materia (alumno_id, materia_id, nota_1, nota_2, nota_3) VALUES (?, ?, ?, ?, ?)";
    const [result] = await baseDatos.execute(sql, [
      alumnoId,
      materiaId,
      nota_1,
      nota_2,
      nota_3,
    ]);

    res.json({
      success: true,
      data: {
        id: result.insertId,
        alumnoId,
        materiaId,
        nota_1,
        nota_2,
        nota_3,
      },
    });
  }
);

// actualizar el nombre de un alumno
app.put("/alumnos/:id", v_Id, v_Alumno, v_Validaciones, async (req, res) => {
  const id = Number(req.params.id);
  const { nombre } = req.body;
  const sql = "UPDATE alumnos SET nombre = ? WHERE id = ?";
  const [result] = await baseDatos.execute(sql, [nombre, id]);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el alumno",
    });
  }

  res.json({
    success: true,
    data: {
      id,
      nombre,
    },
  });
});

// actualizar las notas de un alumno en una materia
app.put(
  "/alumnos/notas/:id",
  v_Id,
  v_Notas,
  v_Inscripcion,
  async (req, res) => {
    const id = Number(req.params.id);
    const { nota_1, nota_2, nota_3 } = req.body;
    const sql =
      "UPDATE alumno_materia SET nota_1 = ?, nota_2 = ?, nota_3 = ? WHERE alumno_id = ?";
    const [result] = await baseDatos.execute(sql, [nota_1, nota_2, nota_3, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "No se encontró la inscripción",
      });
    }

    res.json({
      success: true,
      data: {
        id,
        nota_1,
        nota_2,
        nota_3,
      },
    });
  }
);

// eliminar un alumno
app.delete("alumnis/:id", v_Id, v_Validaciones, async (req, res) => {
  const id = Number(req.params.id);
  const sql = "DELETE FROM alumnos WHERE id = ?";
  const [result] = await baseDatos.execute(sql, [id]);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "no se encontró el alumno",
    });
  }

  res.json({
    success: true,
    message: "se eliminó el alumno",
  });
});

//Materias

// Get todas las materias
app.get("/materias/", async (req, res) => {
  const sql = "SELECT * FROM materia";
  const [rows] = await baseDatos.execute(sql);

  res.json({
    success: true,
    data: rows,
  });
});

// obtener una materia por su id
app.get("/materias/:id", v_Id, v_Validaciones, async (req, res) => {
  const id = Number(req.params.id);
  const sql = "SELECT * FROM materia WHERE id = ?";
  const [rows] = await baseDatos.execute(sql, [id]);

  if (rows.length === 0) {
    return res.status(404).json({
      success: false,
      message: "no se encontró la materia",
    });
  }

  res.json({
    success: true,
    data: rows,
  });
});

// cargar una nueva materia
app.post("/materias/", v_Materia, v_Validaciones, async (req, res) => {
  const { nombre } = req.body;
  const sql = "INSERT INTO materia (nombre) VALUES (?)";
  const [result] = await baseDatos.execute(sql, [nombre]);

  res.status(201).json({
    success: true,
    message: "Se creó la materia",
    data: { id: result.insertId, nombre },
  });
});

// actualizar el nombre de una materia
app.put("/materias/:id", v_Materia, v_Validaciones, async (req, res) => {
  const id = Number(req.params.id);
  const { nombre } = req.body;
  const sql = "UPDATE materia SET nombre = ? WHERE id = ?";
  const [result] = await baseDatos.execute(sql, [nombre, id]);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "no se encontró la materia",
    });
  }

  res.json({
    success: true,
    message: "se actualizó la materia",
    data: { id, nombre },
  });
});

// eliminar una materia
app.delete("/materias/:id", v_Id, v_Validaciones, async (req, res) => {
  const id = Number(req.params.id);
  const sql = "DELETE FROM materia WHERE id = ?";
  const [result] = await baseDatos.execute(sql, [id]);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "no se encontró la materia",
    });
  }

  res.json({
    success: true,
    message: "se eliminó la materia",
  });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
