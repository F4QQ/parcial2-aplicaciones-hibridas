import { Router } from "express"
import * as libroController from "../controllers/libro.controller.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"
import { libroValidate, libroPatchValidate } from "../../middlewares/libro.validate.js"
import { validateId } from "../../middlewares/id.validate.js"

const router = Router()

const admin = [validateToken, validateRol(["admin"])]

router.get("/api/libros", [validateToken], libroController.getLibros)
router.get("/api/libros/:id", [validateToken, validateId], libroController.getLibroById)
router.post("/api/libros", [...admin, libroValidate], libroController.saveLibro)
router.put("/api/libros/:id", [...admin, validateId, libroValidate], libroController.replaceLibro)
router.patch("/api/libros/:id", [...admin, validateId, libroPatchValidate], libroController.updateLibro)
router.delete("/api/libros/:id", [...admin, validateId], libroController.deleteLibro)

export default router
