import { call } from "./api.service"

function queryString(filtros = {}) {
    const params = new URLSearchParams()
    Object.entries(filtros).forEach(([key, value]) => {
        if (value !== "" && value !== undefined && value !== null) params.append(key, value)
    })
    const qs = params.toString()
    return qs ? "?" + qs : ""
}

const getLibros = (filtros) => call("/libros" + queryString(filtros))
const getLibroById = (id) => call("/libros/" + id)
const createLibro = (libro) => call("/libros", "POST", libro)
const updateLibro = (id, libro) => call("/libros/" + id, "PUT", libro)
const deleteLibro = (id) => call("/libros/" + id, "DELETE")

export function useApiLibros() {
    return {
        getLibros,
        getLibroById,
        createLibro,
        updateLibro,
        deleteLibro
    }
}
