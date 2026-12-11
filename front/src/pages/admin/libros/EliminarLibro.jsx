import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useApiLibros } from "../../../services/libros.service"
import { notificarError, notificarOk } from "../../../utils/notificar"
import ConfirmarEliminar from "../../../components/ConfirmarEliminar"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function EliminarLibro() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [libro, setLibro] = useState(null)
    const [estado, setEstado] = useState("LOADING")
    const [eliminando, setEliminando] = useState(false)

    const { getLibroById, deleteLibro } = useApiLibros()

    useEffect(() => {
        getLibroById(id)
            .then(data => {
                setLibro(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id, getLibroById])

    const handleEliminar = async () => {
        setEliminando(true)
        try {
            await deleteLibro(id)
            notificarOk("Libro eliminado")
            navigate("/admin/libros")
        } catch (error) {
            notificarError("No se pudo eliminar el libro", error)
            setEliminando(false)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Libro no encontrado" />

    return (
        <ConfirmarEliminar titulo="Eliminar libro" onConfirm={handleEliminar} volver="/admin/libros" eliminando={eliminando} >
            <p className="mb-1 fw-semibold" >{libro.titulo}</p>
            <p className="text-secondary mb-0" >{libro.autor?.nombre} · {libro.anio}</p>
        </ConfirmarEliminar>
    )
}
