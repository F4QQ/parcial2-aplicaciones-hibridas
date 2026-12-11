import * as usuarioService from "../../services/usuario.service.js"

export async function getUsuarios(req, res) {
    try {
        const usuarios = await usuarioService.getUsers()
        res.status(200).json(usuarios)
    } catch (error) {
        res.status(500).json({ message: "Error al traer los usuarios" })
    }
}

export async function saveUser(req, res) {
    try {
        const user = await usuarioService.saveUser(req.body)
        res.status(201).json(user)
    } catch (error) {
        res.status(error.status ?? 500).json({ message: error.status ? error.message : "Error al guardar el usuario" })
    }
}

export async function login(req, res) {
    try {
        const user = await usuarioService.login(req.body)
        if (!user) return res.status(401).json({ message: "Usuario/Contraseña invalido" })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: "Error al iniciar sesion" })
    }
}

export async function cambiarRol(req, res) {
    try {
        const id = req.params.id
        if (id == req.usuario._id) return res.status(400).json({ message: "No puede cambiar su propio rol" })
        const user = await usuarioService.cambiarRol(id, req.body.rol)
        if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: "No se pudo asignar el rol" })
    }
}

export async function deleteUsuario(req, res) {
    try {
        const id = req.params.id
        if (id == req.usuario._id) return res.status(400).json({ message: "No puede eliminar su propio usuario" })
        const user = await usuarioService.eliminarUsuario(id)
        if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: "No se pudo eliminar el usuario" })
    }
}
