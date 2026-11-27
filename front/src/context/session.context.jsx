import { createContext, useContext, useState } from "react"
import { jwtDecode } from "jwt-decode"

export const contexto = createContext()

function payloadValido(token) {
    try {
        const payload = jwtDecode(token)
        if (payload.exp * 1000 < Date.now()) return null
        return payload
    } catch {
        return null
    }
}

function usuarioGuardado() {
    const usuario = JSON.parse(localStorage.getItem("usuario") ?? null)
    if (usuario?.token && payloadValido(usuario.token)) return usuario
    localStorage.removeItem("usuario")
    return null
}

export function useSession() {
    return useContext(contexto)
}

export function useLogin() {
    const { onLogin } = useSession()
    return onLogin
}

export function useLogout() {
    const { onLogout } = useSession()
    return onLogout
}

export function useRol() {
    const { onRol } = useSession()
    return onRol
}

export function useUsuario() {
    const { usuario } = useSession()
    return usuario
}

export function useIsAdmin() {
    const onRol = useRol()
    return onRol() == "admin"
}

export function SessionProvider({ children }) {
    const [usuario, setUsuario] = useState(usuarioGuardado)

    const onLogin = (usuario) => {
        delete usuario.rol
        localStorage.setItem("usuario", JSON.stringify(usuario))
        setUsuario(usuario)
    }

    const onLogout = () => {
        localStorage.removeItem("usuario")
        setUsuario(null)
    }

    const onRol = () => {
        if (!usuario?.token) return null
        return payloadValido(usuario.token)?.rol ?? null
    }

    return (
        <contexto.Provider value={{ usuario, onLogin, onLogout, onRol }} >
            {children}
        </contexto.Provider>)
}
