import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import { useApiLibros } from "../../services/libros.service"
import { useApiAutores } from "../../services/autores.service"
import { notificarError, notificarOk } from "../../utils/notificar"
import LibroForm from "../../components/libros/LibroForm"
import Loading from "../../components/Loading"
import MensajeError from "../../components/MensajeError"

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
            const nuevo = await createLibro(libro)
            notificarOk("Libro creado")
            navigate("/libros/" + nuevo._id)
        } catch (error) {
            notificarError("No se pudo guardar el libro", error)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="No se pudieron cargar los autores" />

    return (
        <div className="mx-auto" style={{ maxWidth: "760px" }} >
            <h1 className="h2 mb-3" >Nuevo libro</h1>
            {autores.length == 0
                ? <p>Primero tenés que <Link to="/autores/nuevo" >cargar un autor</Link>.</p>
                : <LibroForm autores={autores} onSubmit={onSubmit} textoBoton="Crear libro" />
            }
        </div>
    )
}
