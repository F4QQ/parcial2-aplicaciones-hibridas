import { ObjectId } from "mongodb"
import { db } from "./db.service.js"

const autores = db.collection("autores")
const libros = db.collection("libros")

const activo = { eliminado: { $ne: true } }

const escapar = (texto) => String(texto).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

export async function getAutores(filtros = {}) {
    const filter = { ...activo }
    if (filtros.nombre) filter.nombre = { $regex: escapar(filtros.nombre), $options: "i" }
    if (filtros.nacionalidad) filter.nacionalidad = { $regex: escapar(filtros.nacionalidad), $options: "i" }

    return await autores.find(filter).sort({ nombre: 1 }).toArray()
}

export async function getAutorById(id) {
    return await autores.findOne({ _id: new ObjectId(id), ...activo })
}

export async function guardarAutor(autor) {
    const nuevo = { ...autor, creado: new Date() }
    const { insertedId } = await autores.insertOne(nuevo)
    return { ...nuevo, _id: insertedId }
}

async function sincronizarNombreEnLibros(id, nombre) {
    if (!nombre) return
    await libros.updateMany(
        { "autor._id": new ObjectId(id) },
        { $set: { "autor.nombre": nombre } }
    )
}

export async function reemplazarAutor(autor, id) {
    const existente = await getAutorById(id)
    if (!existente) return null
    await autores.replaceOne(
        { _id: new ObjectId(id) },
        { ...autor, creado: existente.creado, actualizado: new Date() }
    )
    await sincronizarNombreEnLibros(id, autor.nombre)
    return await getAutorById(id)
}

export async function actualizarAutor(cambios, id) {
    const { matchedCount } = await autores.updateOne(
        { _id: new ObjectId(id), ...activo },
        { $set: { ...cambios, actualizado: new Date() } }
    )
    if (matchedCount == 0) return null
    await sincronizarNombreEnLibros(id, cambios.nombre)
    return await getAutorById(id)
}

export async function eliminarAutor(id) {
    const autor = await getAutorById(id)
    if (!autor) return null

    const cantidad = await libros.countDocuments({ "autor._id": new ObjectId(id), ...activo })
    if (cantidad > 0) {
        const error = new Error(`No se puede eliminar: el autor tiene ${cantidad} libro(s) cargado(s)`)
        error.status = 409
        throw error
    }

    await autores.updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )
    return autor
}
