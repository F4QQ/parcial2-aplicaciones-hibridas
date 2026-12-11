import { call } from "./api.service"

const getUsuarios = () => call("/usuarios")
const cambiarRol = (id, rol) => call("/usuarios/" + id + "/rol", "PATCH", { rol })
const deleteUsuario = (id) => call("/usuarios/" + id, "DELETE")

export function useApiUsuarios() {
    return {
        getUsuarios,
        cambiarRol,
        deleteUsuario
    }
}
