import { autorSchema } from "../schemas/autor.js"
import { validateSchema } from "./schema.validate.js"

export const autorValidate = validateSchema(autorSchema)
export const autorPatchValidate = validateSchema(
    autorSchema.partial().refine(datos => Object.keys(datos).length > 0, "Debe enviar al menos un campo para actualizar")
)
