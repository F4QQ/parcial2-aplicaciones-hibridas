import { ObjectId } from "mongodb"
import { db } from "./db.service.js"
import { getAutorById } from "./autor.service.js"

const libros = db.collection("libros")

const activo = { eliminado: { $ne: true } }

const escapar = (texto) => String(texto).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

export async function getLibros(filtros = {}) {
    const filter = { ...activo }

    const page = Math.max(parseInt(filtros?.page) || 1, 1)
    const limit = Math.max(parseInt(filtros?.limit) || 10, 1)
    const skip = (page - 1) * limit

    if (filtros.titulo) filter.titulo = { $regex: escapar(filtros.titulo), $options: "i" }
    if (filtros.genero) filter.genero = String(filtros.genero)
    if (filtros.autor && ObjectId.isValid(String(filtros.autor))) filter["autor._id"] = new ObjectId(String(filtros.autor))

    return await libros.find(filter)
        .sort({ titulo: 1 })
        .skip(skip)
        .limit(limit)
        .toArray()
}

export async function getLibroById(id) {
    return await libros.findOne({ _id: new ObjectId(id), ...activo })
}

async function resolverAutor(autor_id) {
    const autor = await getAutorById(autor_id)
    if (!autor) {
        const error = new Error("El autor seleccionado no existe")
        error.status = 400
        throw error
    }
    return { _id: autor._id, nombre: autor.nombre }
}

export async function guardarLibro(datos, usuario) {
    const { autor_id, ...libro } = datos
    const nuevo = {
        ...libro,
        portada: libro.portada || null,
        autor: await resolverAutor(autor_id),
        creado_por: { _id: new ObjectId(usuario._id), username: usuario.username },
        creado: new Date()
    }
    const { insertedId } = await libros.insertOne(nuevo)
    return { ...nuevo, _id: insertedId }
}

export async function reemplazarLibro(datos, id) {
    const existente = await getLibroById(id)
    if (!existente) return null

    const { autor_id, ...libro } = datos
    await libros.replaceOne(
        { _id: new ObjectId(id) },
        {
            ...libro,
            portada: libro.portada || null,
            autor: await resolverAutor(autor_id),
            creado_por: existente.creado_por,
            creado: existente.creado,
            actualizado: new Date()
        }
    )
    return await getLibroById(id)
}

export async function actualizarLibro(datos, id) {
    const existente = await getLibroById(id)
    if (!existente) return null

    const { autor_id, ...cambios } = datos
    if (autor_id) cambios.autor = await resolverAutor(autor_id)
    if (cambios.portada === "") cambios.portada = null

    await libros.updateOne(
        { _id: new ObjectId(id) },
        { $set: { ...cambios, actualizado: new Date() } }
    )
    return await getLibroById(id)
}

export async function eliminarLibro(id) {
    const libro = await getLibroById(id)
    if (!libro) return null
    await libros.updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )
    return libro
}
