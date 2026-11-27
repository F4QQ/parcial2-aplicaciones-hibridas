import { Router } from "express"
import * as autorController from "../controllers/autor.controller.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"
import { autorValidate, autorPatchValidate } from "../../middlewares/autor.validate.js"
import { validateId } from "../../middlewares/id.validate.js"

const router = Router()

const admin = [validateToken, validateRol(["admin"])]

router.get("/api/autores", [validateToken], autorController.getAutores)
router.get("/api/autores/:id", [validateToken, validateId], autorController.getAutorById)
router.get("/api/autores/:id/libros", [validateToken, validateId], autorController.getLibrosDeAutor)
router.post("/api/autores", [...admin, autorValidate], autorController.saveAutor)
router.put("/api/autores/:id", [...admin, validateId, autorValidate], autorController.replaceAutor)
router.patch("/api/autores/:id", [...admin, validateId, autorPatchValidate], autorController.updateAutor)
router.delete("/api/autores/:id", [...admin, validateId], autorController.deleteAutor)

export default router
