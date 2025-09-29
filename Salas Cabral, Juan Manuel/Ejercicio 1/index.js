import express from "express";
import baseDatos from "./config/baseDatos.js";
import {
  v_baseAltura,
  v_id,
  validarErrores,
} from "./middlewares/validaciones.js";

const app = express();
const port = 3000;

const calcularPerimetro = (base, altura) => {
  return 2 * (base + altura);
};

const calcularSuperficie = (base, altura) => {
  return base * altura;
};

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola mundo");
});

app.get("/rectangulos", async (req, res) => {
  const sql = "SELECT * FROM rectangulos";

  const [rows] = await baseDatos.execute(sql);
  res.json({ success: true, data: rows });
});

app.post("/rectangulo", v_baseAltura, validarErrores, async (req, res) => {
  const { altura, base } = req.body;
  const perimetro = calcularPerimetro(base, altura);
  const superficie = calcularSuperficie(base, altura);

  const [cargarRectangulo] = await baseDatos.execute(
    "INSERT INTO rectangulos (altura, base, perimetro, superficie) VALUES (?, ?, ?, ?)",
    [altura, base, perimetro, superficie]
  );
  res.status(201).json({
    success: true,
    message: "Rectángulo creado",
    data: {
      id: cargarRectangulo.insertId,
      altura,
      base,
      perimetro,
      superficie,
    },
  });
});

app.get("/rectangulo/:id", v_id, validarErrores, async (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM rectangulos WHERE id = ?";

  const [rows] = await baseDatos.execute(sql, [id]);
  if (rows.length < 1) {
    return res.status(404).json({ success: false, message: "No encontrado" });
  }
  res.json({ success: true, data: rows[0] });
});

app.put("/rectangulo/:id", v_id, validarErrores, async (req, res) => {
  const { id } = req.params;
  const { altura, base } = req.body;
  const perimetro = calcularPerimetro(base, altura);
  const superficie = calcularSuperficie(base, altura);

  const [result] = await baseDatos.execute(
    "UPDATE rectangulos SET altura = ?, base = ?, perimetro = ?, superficie = ? WHERE id = ?",
    [altura, base, perimetro, superficie, id]
  );
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: "No encontrado" });
  }
  res.json({
    success: true,
    message: "Rectángulo actualizado",
    data: {
      id: result.affectedRows,
      altura,
      base,
      perimetro,
      superficie,
    },
  });
});

app.delete("/rectangulo/:id", v_id, validarErrores, async (req, res) => {
  const { id } = req.params;

  const [result] = await baseDatos.execute(
    "DELETE FROM rectangulos WHERE id = ?",
    [id]
  );
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: "No encontrado" });
  }
  res.json({
    success: true,
    message: "Rectángulo eliminado",
    data: {
      id: result.affectedRows,
    },
  });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
