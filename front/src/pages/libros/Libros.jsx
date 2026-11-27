import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useApiLibros } from "../../services/libros.service"
import { useIsAdmin } from "../../context/session.context"
import LibroItem from "../../components/libros/LibroItem"
import LibroFiltros from "../../components/libros/LibroFiltros"
import Paginacion from "../../components/Paginacion"
import Loading from "../../components/Loading"
import MensajeError from "../../components/MensajeError"

const LIMITE = 6

export default function Libros() {
    const [libros, setLibros] = useState([])
    const [estado, setEstado] = useState("LOADING")
    const [filtros, setFiltros] = useState({ titulo: "", genero: "", page: 1 })

    const { getLibros } = useApiLibros()
    const isAdmin = useIsAdmin()

    useEffect(() => {
        getLibros({ ...filtros, limit: LIMITE })
            .then(data => {
                setLibros(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [filtros, getLibros])

    const handleFiltrar = (nuevos) => {
        setEstado("LOADING")
        setFiltros({ ...nuevos, page: 1 })
    }

    const handlePagina = (page) => {
        setEstado("LOADING")
        setFiltros({ ...filtros, page })
    }

    let contenido
    switch (estado) {
        case "LOADING":
            contenido = <Loading />
            break
        case "READY":
            contenido = libros.length == 0
                ? <p className="text-secondary" >No se encontraron libros.</p>
                : <div className="row g-3" >
                    {libros.map(libro => <LibroItem key={libro._id} libro={libro} isAdmin={isAdmin} />)}
                </div>
            break
        default:
            contenido = <MensajeError message="Error al traer los libros" />
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3" >
                <h1 className="h2 m-0" >Libros</h1>
                {isAdmin && <Link className="btn btn-primary" to="/libros/nuevo" >+ Nuevo libro</Link>}
            </div>
            <LibroFiltros filtros={filtros} onFiltrar={handleFiltrar} />
            {contenido}
            {estado == "READY" && (filtros.page > 1 || libros.length == LIMITE) &&
                <Paginacion page={filtros.page} hayMas={libros.length == LIMITE} onCambiar={handlePagina} />}
        </div>
    )
}
