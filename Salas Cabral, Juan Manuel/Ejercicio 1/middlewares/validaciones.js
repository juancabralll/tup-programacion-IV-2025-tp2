import { body, param, validationResult } from "express-validator";

export const v_baseAltura = [
  body("altura")
    .isFloat({ min: 0.1 })
    .withMessage("La altura debe ser un número mayor a 0"),
  body("base")
    .isFloat({ min: 0.1 })
    .withMessage("La base debe ser un número mayor a 0"),
];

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
