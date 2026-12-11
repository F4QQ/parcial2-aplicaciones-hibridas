import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { db } from "./db.service.js"

const usuarios = db.collection("usuarios")

const sinPassword = { projection: { password: 0 } }

export async function getUsers() {
    return await usuarios.find({}, sinPassword).sort({ name: 1 }).toArray()
}

export async function saveUser(usuario) {
    const existe = await usuarios.findOne({ email: usuario.email })
    if (existe) {
        const error = new Error("El email ya esta registrado")
        error.status = 409
        throw error
    }

    const nuevo = {
        name: usuario.name,
        username: usuario.username,
        email: usuario.email,
        password: await bcrypt.hash(usuario.password, 10),
        rol: "user",
        creado: new Date()
    }
    const { insertedId } = await usuarios.insertOne(nuevo)
    return { _id: insertedId, name: nuevo.name, username: nuevo.username, email: nuevo.email, rol: nuevo.rol }
}

export async function login(usuario) {
    const usuarioDB = await usuarios.findOne({ email: usuario.email })
    if (!usuarioDB) return null

    const ok = await bcrypt.compare(usuario.password, usuarioDB.password)
    if (!ok) return null

    const token = jwt.sign({
        _id: usuarioDB._id,
        email: usuarioDB.email,
        name: usuarioDB.name,
        username: usuarioDB.username,
        rol: usuarioDB.rol
    }, process.env.JWT_SECRET, { expiresIn: "2h" })

    return {
        _id: usuarioDB._id,
        email: usuarioDB.email,
        name: usuarioDB.name,
        username: usuarioDB.username,
        rol: usuarioDB.rol,
        token: token
    }
}

export async function cambiarRol(id, rol) {
    const { matchedCount } = await usuarios.updateOne(
        { _id: new ObjectId(id) },
        { $set: { rol: rol } }
    )
    if (matchedCount == 0) return null
    return await usuarios.findOne({ _id: new ObjectId(id) }, sinPassword)
}

export async function eliminarUsuario(id) {
    const usuario = await usuarios.findOne({ _id: new ObjectId(id) }, sinPassword)
    if (!usuario) return null
    await usuarios.deleteOne({ _id: new ObjectId(id) })
    return usuario
}
