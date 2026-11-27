import { usuarioSchema, loginSchema, rolSchema } from "../schemas/usuario.js"
import { validateSchema } from "./schema.validate.js"

export const usuarioValidate = validateSchema(usuarioSchema)
export const loginValidate = validateSchema(loginSchema)
export const rolValidate = validateSchema(rolSchema)
