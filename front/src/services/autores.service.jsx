import { call } from "./api.service"

const getAutores = () => call("/autores")
const getAutorById = (id) => call("/autores/" + id)
const getLibrosDeAutor = (id) => call("/autores/" + id + "/libros")
const createAutor = (autor) => call("/autores", "POST", autor)
const updateAutor = (id, autor) => call("/autores/" + id, "PUT", autor)
const deleteAutor = (id) => call("/autores/" + id, "DELETE")

export function useApiAutores() {
    return {
        getAutores,
        getAutorById,
        getLibrosDeAutor,
        createAutor,
        updateAutor,
        deleteAutor
    }
}
