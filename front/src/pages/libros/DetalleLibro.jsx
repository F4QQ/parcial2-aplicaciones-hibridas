import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { useApiLibros } from "../../services/libros.service"
import { useIsAdmin } from "../../context/session.context"
import LibroDetalle from "../../components/libros/LibroDetalle"
import Loading from "../../components/Loading"
import MensajeError from "../../components/MensajeError"

export default function DetalleLibro() {
    const { id } = useParams()
    const [libro, setLibro] = useState(null)
    const [estado, setEstado] = useState("LOADING")

    const { getLibroById } = useApiLibros()
    const isAdmin = useIsAdmin()

    useEffect(() => {
        getLibroById(id)
            .then(data => {
                setLibro(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id, getLibroById])

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Libro no encontrado" />

    return (
        <div>
            <LibroDetalle libro={libro} />
            <div className="d-flex gap-2 mt-4" >
                <Link className="btn btn-outline-secondary" to="/libros" >Volver</Link>
                {isAdmin && <>
                    <Link className="btn btn-warning" to={`/libros/${libro._id}/editar`} >Editar</Link>
                    <Link className="btn btn-danger" to={`/libros/${libro._id}/eliminar`} >Eliminar</Link>
                </>}
            </div>
        </div>
    )
}
