import { ZodError } from "zod";

export const validateNote = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body)
        next()
    } catch (error) {
        // 1. Verificamos si el error es realmente de Zod
        if (error instanceof ZodError) {
            return res.status(400).json({
                // Usamos .issues que es lo más estándar en Zod
                errors: error.issues.map(issue => ({
                    campo: issue.path.join("."),
                    mensaje: issue.message
                }))
            });
        }

        // 2. Si es otro tipo de error inesperado
        return res.status(500).json({
            message: "Error interno del servidor",
            details: error.message
        });
    }
}