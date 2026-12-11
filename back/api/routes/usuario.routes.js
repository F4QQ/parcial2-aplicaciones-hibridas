import { Router } from "express"
import * as usuarioController from "../controllers/usuario.controller.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"
import { usuarioValidate, loginValidate, rolValidate } from "../../middlewares/usuario.validate.js"
import { validateId } from "../../middlewares/id.validate.js"

const router = Router()

router.post("/api/usuarios", [usuarioValidate], usuarioController.saveUser)
router.post("/api/usuarios/login", [loginValidate], usuarioController.login)
router.get("/api/usuarios", [validateToken, validateRol(["admin"])], usuarioController.getUsuarios)
router.patch("/api/usuarios/:id/rol", [validateToken, validateRol(["admin"]), validateId, rolValidate], usuarioController.cambiarRol)
router.delete("/api/usuarios/:id", [validateToken, validateRol(["admin"]), validateId], usuarioController.deleteUsuario)

export default router
