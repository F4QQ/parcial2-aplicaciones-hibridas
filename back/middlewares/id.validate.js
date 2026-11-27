import { ObjectId } from "mongodb"

export function validateId(req, res, next) {
    if (ObjectId.isValid(req.params.id) && String(req.params.id).length == 24) next()
    else res.status(400).json({ message: "El id no es valido" })
}
