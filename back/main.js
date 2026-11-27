import express from "express"
import cors from "cors"
import usuariosApiRoute from "./api/routes/usuario.routes.js"
import autoresApiRoute from "./api/routes/autor.routes.js"
import librosApiRoute from "./api/routes/libro.routes.js"

const app = express()

app.use(cors())
app.use(express.json())
app.use("/", express.static("public"))

app.use(usuariosApiRoute)
app.use(autoresApiRoute)
app.use(librosApiRoute)

app.use((req, res) => {
    res.status(404).json({ message: "Recurso no encontrado" })
})

app.use((error, req, res, next) => {
    res.status(error.status ?? 500).json({ message: error.status == 400 ? "JSON invalido" : "Error en el servidor" })
})

const PORT = process.env.PORT ?? 2026
app.listen(PORT, (error) => {
    if (error) return console.log(`No se pudo iniciar el servidor: ${error.code == "EADDRINUSE" ? `el puerto ${PORT} ya esta en uso` : error.message}`)
    console.log(`Funcionando... http://localhost:${PORT}`)
})
