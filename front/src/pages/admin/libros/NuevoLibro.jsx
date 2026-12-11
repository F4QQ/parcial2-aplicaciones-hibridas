import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import { useApiLibros } from "../../../services/libros.service"
import { useApiAutores } from "../../../services/autores.service"
import { notificarError, notificarOk } from "../../../utils/notificar"
import LibroForm from "../../../components/libros/LibroForm"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function NuevoLibro() {
    const navigate = useNavigate()
    const [autores, setAutores] = useState([])
    const [estado, setEstado] = useState("LOADING")

    const { createLibro } = useApiLibros()
    const { getAutores } = useApiAutores()

    useEffect(() => {
        getAutores()
            .then(data => {
                setAutores(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [getAutores])

    const onSubmit = async (libro) => {
        try {
            await createLibro(libro)
            notificarOk("Libro creado")
            navigate("/admin/libros")
        } catch (error) {
            notificarError("No se pudo guardar el libro", error)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="No se pudieron cargar los autores" />

    return (
        <div className="mx-auto" style={{ maxWidth: "760px" }} >
            <h2 className="h4 mb-3" >Nuevo libro</h2>
            {autores.length == 0
                ? <p>Primero tenés que <Link to="/admin/autores/nuevo" >cargar un autor</Link>.</p>
                : <LibroForm autores={autores} onSubmit={onSubmit} textoBoton="Crear libro" />
            }
        </div>
    )
}
