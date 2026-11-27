import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { useApiAutores } from "../../services/autores.service"
import { useIsAdmin } from "../../context/session.context"
import AutorDetalle from "../../components/autores/AutorDetalle"
import Loading from "../../components/Loading"
import MensajeError from "../../components/MensajeError"

export default function DetalleAutor() {
    const { id } = useParams()
    const [autor, setAutor] = useState(null)
    const [libros, setLibros] = useState([])
    const [estado, setEstado] = useState("LOADING")

    const { getAutorById, getLibrosDeAutor } = useApiAutores()
    const isAdmin = useIsAdmin()

    useEffect(() => {
        Promise.all([getAutorById(id), getLibrosDeAutor(id)])
            .then(([autor, libros]) => {
                setAutor(autor)
                setLibros(libros)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id, getAutorById, getLibrosDeAutor])

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Autor no encontrado" />

    return (
        <div>
            <AutorDetalle autor={autor} libros={libros} />
            <div className="d-flex gap-2 mt-4" >
                <Link className="btn btn-outline-secondary" to="/autores" >Volver</Link>
                {isAdmin && <>
                    <Link className="btn btn-warning" to={`/autores/${autor._id}/editar`} >Editar</Link>
                    <Link className="btn btn-danger" to={`/autores/${autor._id}/eliminar`} >Eliminar</Link>
                </>}
            </div>
        </div>
    )
}
