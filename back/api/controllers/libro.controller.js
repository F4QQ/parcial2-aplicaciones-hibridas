import * as libroService from "../../services/libro.service.js"

export async function getLibros(req, res) {
    try {
        const libros = await libroService.getLibros(req.query)
        res.status(200).json(libros)
    } catch (error) {
        res.status(500).json({ message: "Error al traer los libros" })
    }
}

export async function getLibroById(req, res) {
    try {
        const libro = await libroService.getLibroById(req.params.id)
        if (libro) res.status(200).json(libro)
        else res.status(404).json({ message: "Libro no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el libro" })
    }
}

export async function saveLibro(req, res) {
    try {
        const libro = await libroService.guardarLibro(req.body, req.usuario)
        res.status(201).json(libro)
    } catch (error) {
        res.status(error.status ?? 500).json({ message: error.status ? error.message : "Error al agregar el libro" })
    }
}

export async function replaceLibro(req, res) {
    try {
        const libro = await libroService.reemplazarLibro(req.body, req.params.id)
        if (libro) res.status(200).json(libro)
        else res.status(404).json({ message: "Libro no encontrado" })
    } catch (error) {
        res.status(error.status ?? 500).json({ message: error.status ? error.message : "Error al reemplazar el libro" })
    }
}

export async function updateLibro(req, res) {
    try {
        const libro = await libroService.actualizarLibro(req.body, req.params.id)
        if (libro) res.status(200).json(libro)
        else res.status(404).json({ message: "Libro no encontrado" })
    } catch (error) {
        res.status(error.status ?? 500).json({ message: error.status ? error.message : "Error al actualizar el libro" })
    }
}

export async function deleteLibro(req, res) {
    try {
        const libro = await libroService.eliminarLibro(req.params.id)
        if (libro) res.status(200).json(libro)
        else res.status(404).json({ message: "Libro no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar el libro" })
    }
}
