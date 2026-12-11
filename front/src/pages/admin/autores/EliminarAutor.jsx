import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useApiAutores } from "../../../services/autores.service"
import { notificarError, notificarOk } from "../../../utils/notificar"
import ConfirmarEliminar from "../../../components/ConfirmarEliminar"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function EliminarAutor() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [autor, setAutor] = useState(null)
    const [estado, setEstado] = useState("LOADING")
    const [eliminando, setEliminando] = useState(false)

    const { getAutorById, deleteAutor } = useApiAutores()

    useEffect(() => {
        getAutorById(id)
            .then(data => {
                setAutor(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id, getAutorById])

    const handleEliminar = async () => {
        setEliminando(true)
        try {
            await deleteAutor(id)
            notificarOk("Autor eliminado")
            navigate("/admin/autores")
        } catch (error) {
            notificarError("No se pudo eliminar el autor", error)
            setEliminando(false)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Autor no encontrado" />

    return (
        <ConfirmarEliminar titulo="Eliminar autor" onConfirm={handleEliminar} volver="/admin/autores" eliminando={eliminando} >
            <p className="mb-1 fw-semibold" >{autor.nombre}</p>
            <p className="text-secondary mb-0" >{autor.nacionalidad} · {autor.nacimiento}</p>
            <p className="small text-secondary mt-2 mb-0" >Solo se puede eliminar un autor que no tenga libros cargados.</p>
        </ConfirmarEliminar>
    )
}
