import { body, param, validationResult } from "express-validator";

export const v_tipoTarea = body("tipo_tarea")
  .exists()
  .withMessage("El tipo de tarea debe ser una cadena de texto")
  .isString()
  .withMessage("El tipo de tarea debe ser una cadena de texto")
  .notEmpty()
  .withMessage("El tipo de tarea no puede estar vacío")
  .isLength({ min: 1, max: 100 })
  .withMessage(
    "El tipo de tarea debe tener un tamaño máximo de 100 caracteres"
  );

export const v_id = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero mayor a 0"),
];

export const validarErrores = (req, res, next) => {
  const validaciones = validationResult(req);
  if (!validaciones.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Falla de validación",
      errores: validaciones.array(),
    });
  }
  next();
};

export const queryCompletado = (req, res, next) => {
  const { completado } = req.query;
  if (
    typeof completado !== "undefined" &&
    completado !== "true" &&
    completado !== "false"
  ) {
    return res.status(400).json({
      success: false,
      message: "El parámetro completado debe ser true o false",
    });
  }
  next();
};
