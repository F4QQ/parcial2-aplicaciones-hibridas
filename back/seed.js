import bcrypt from "bcrypt"
import { client, db } from "./services/db.service.js"

const ADMIN = {
    name: "Administrador",
    username: "admin",
    email: "admin@biblioteca.com",
    password: "Admin1234@"
}

const USUARIO = {
    name: "Usuario",
    username: "usuario",
    email: "usuario@gmail.com",
    password: "Usuario123@"
}

const AUTORES = [
    { nombre: "Jorge Luis Borges", nacionalidad: "Argentina", nacimiento: 1899, biografia: "Escritor, poeta y ensayista argentino, una de las figuras clave de la literatura en español del siglo XX." },
    { nombre: "Julio Cortázar", nacionalidad: "Argentina", nacimiento: 1914, biografia: "Escritor y traductor argentino, renovador del cuento y autor de novelas experimentales." },
    { nombre: "Ursula K. Le Guin", nacionalidad: "Estados Unidos", nacimiento: 1929, biografia: "Escritora estadounidense de ciencia ficción y fantasía, conocida por el ciclo de Terramar." }
]

const LIBROS = [
    { titulo: "Ficciones", portada: "/img/libros/ficciones.webp", autor: 0, genero: "Cuento", anio: 1944, paginas: 224, sinopsis: "Colección de cuentos que incluye laberintos, bibliotecas infinitas y mundos imaginarios." },
    { titulo: "El Aleph", portada: "/img/libros/el_aleph.webp", autor: 0, genero: "Cuento", anio: 1949, paginas: 192, sinopsis: "Cuentos sobre el infinito, la identidad y el tiempo, entre ellos el célebre relato que da nombre al libro." },
    { titulo: "Rayuela", portada: "/img/libros/rayuela.webp", autor: 1, genero: "Novela", anio: 1963, paginas: 600, sinopsis: "Novela que puede leerse en distintos órdenes y sigue a Horacio Oliveira entre París y Buenos Aires." },
    { titulo: "Bestiario", portada: "/img/libros/bestiario.webp", autor: 1, genero: "Cuento", anio: 1951, paginas: 160, sinopsis: "Primer libro de cuentos de Cortázar, donde lo fantástico irrumpe en la vida cotidiana." },
    { titulo: "Un mago de Terramar", portada: "/img/libros/Un_mago_de_Terramar.jpg", autor: 2, genero: "Fantasia", anio: 1968, paginas: 240, sinopsis: "Ged, un joven con un gran talento para la magia, libera por orgullo una sombra que lo perseguirá." }
]

try {
    await db.collection("usuarios").createIndex({ email: 1 }, { unique: true })

    const existe = await db.collection("usuarios").findOne({ email: ADMIN.email })
    let admin = existe
    if (!existe) {
        const nuevo = { ...ADMIN, password: await bcrypt.hash(ADMIN.password, 10), rol: "admin", creado: new Date() }
        const { insertedId } = await db.collection("usuarios").insertOne(nuevo)
        admin = { ...nuevo, _id: insertedId }
        console.log(`Usuario admin creado: ${ADMIN.email} / ${ADMIN.password}`)
    } else {
        console.log("El usuario admin ya existia")
    }

    if (!await db.collection("usuarios").findOne({ email: USUARIO.email })) {
        await db.collection("usuarios").insertOne({ ...USUARIO, password: await bcrypt.hash(USUARIO.password, 10), rol: "user", creado: new Date() })
        console.log(`Usuario comun creado: ${USUARIO.email} / ${USUARIO.password}`)
    }

    if (await db.collection("autores").countDocuments() == 0) {
        const { insertedIds } = await db.collection("autores").insertMany(AUTORES.map(a => ({ ...a, creado: new Date() })))
        await db.collection("libros").insertMany(LIBROS.map(({ autor, ...libro }) => ({
            ...libro,
            autor: { _id: insertedIds[autor], nombre: AUTORES[autor].nombre },
            creado_por: { _id: admin._id, username: admin.username },
            creado: new Date()
        })))
        console.log(`Se cargaron ${AUTORES.length} autores y ${LIBROS.length} libros de ejemplo`)
    } else {
        console.log("Ya habia autores cargados, no se agregan datos de ejemplo")
    }

    let portadas = 0
    for (const libro of LIBROS) {
        const { modifiedCount } = await db.collection("libros").updateMany(
            { titulo: libro.titulo, portada: null },
            { $set: { portada: libro.portada } }
        )
        portadas += modifiedCount
    }
    if (portadas > 0) console.log(`Se agregaron ${portadas} portada(s) a los libros de ejemplo`)
} catch (error) {
    console.log("Error al ejecutar el seed:", error.message)
} finally {
    await client.close()
}
