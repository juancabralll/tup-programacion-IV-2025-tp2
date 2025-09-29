import { body, param, validationResult } from "express-validator";

export const v_Id = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("El ID debe ser un entero positivo"),
];

export const v_Materia = [
  body("nombre")
    .isString()
    .withMessage("El nombre debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El nombre no puede estar vacío"),
];

export const v_Alumno = [
  body("nombre")
    .isString()
    .withMessage("El nombre debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El nombre no puede estar vacío"),
];

export const v_Inscripcion = [
  body("alumnoId")
    .isInt({ min: 1 })
    .withMessage("El ID del alumno debe ser un entero positivo"),
  body("materiaId")
    .isInt({ min: 1 })
    .withMessage("El ID de la materia debe ser un entero positivo"),
  body("nota_1")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota_1 debe ser un número entre 0 y 10"),
  body("nota_2")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota_2 debe ser un número entre 0 y 10"),
  body("nota_3")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota_3 debe ser un número entre 0 y 10"),
];

export const v_Notas = [
  body("nota_1")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota_1 debe ser un número entre 0 y 10"),
  body("nota_2")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota_2 debe ser un número entre 0 y 10"),
  body("nota_3")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota_3 debe ser un número entre 0 y 10"),
];

export const v_Validaciones = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};
