import { libroSchema } from "../schemas/libro.js"
import { validateSchema } from "./schema.validate.js"

export const libroValidate = validateSchema(libroSchema)
export const libroPatchValidate = validateSchema(
    libroSchema.partial().refine(datos => Object.keys(datos).length > 0, "Debe enviar al menos un campo para actualizar")
)
