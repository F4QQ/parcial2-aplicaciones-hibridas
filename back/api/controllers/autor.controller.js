import * as autorService from "../../services/autor.service.js"
import * as libroService from "../../services/libro.service.js"

export async function getAutores(req, res) {
    try {
        const autores = await autorService.getAutores(req.query)
        res.status(200).json(autores)
    } catch (error) {
        res.status(500).json({ message: "Error al traer los autores" })
    }
}

export async function getAutorById(req, res) {
    try {
        const autor = await autorService.getAutorById(req.params.id)
        if (autor) res.status(200).json(autor)
        else res.status(404).json({ message: "Autor no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el autor" })
    }
}

export async function getLibrosDeAutor(req, res) {
    try {
        const autor = await autorService.getAutorById(req.params.id)
        if (!autor) return res.status(404).json({ message: "Autor no encontrado" })
        const libros = await libroService.getLibros({ ...req.query, autor: req.params.id, limit: req.query.limit ?? 100 })
        res.status(200).json(libros)
    } catch (error) {
        res.status(500).json({ message: "Error al traer los libros del autor" })
    }
}

export async function saveAutor(req, res) {
    try {
        const autor = await autorService.guardarAutor(req.body)
        res.status(201).json(autor)
    } catch (error) {
        res.status(500).json({ message: "Error al agregar el autor" })
    }
}

export async function replaceAutor(req, res) {
    try {
        const autor = await autorService.reemplazarAutor(req.body, req.params.id)
        if (autor) res.status(200).json(autor)
        else res.status(404).json({ message: "Autor no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al reemplazar el autor" })
    }
}

export async function updateAutor(req, res) {
    try {
        const autor = await autorService.actualizarAutor(req.body, req.params.id)
        if (autor) res.status(200).json(autor)
        else res.status(404).json({ message: "Autor no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar el autor" })
    }
}

export async function deleteAutor(req, res) {
    try {
        const autor = await autorService.eliminarAutor(req.params.id)
        if (autor) res.status(200).json(autor)
        else res.status(404).json({ message: "Autor no encontrado" })
    } catch (error) {
        res.status(error.status ?? 500).json({ message: error.status ? error.message : "Error al eliminar el autor" })
    }
}
