import { call } from "./api.service"

const login = (usuario) => call("/usuarios/login", "POST", usuario)
const register = (usuario) => call("/usuarios", "POST", usuario)

export function useApiAuth() {
    return {
        login,
        register
    }
}
