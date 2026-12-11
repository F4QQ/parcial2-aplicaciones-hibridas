import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useApiLibros } from "../../../services/libros.service"
import LibroFila from "../../../components/admin/LibroFila"
import LibroFiltros from "../../../components/libros/LibroFiltros"
import Paginacion from "../../../components/Paginacion"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

const LIMITE = 10

export default function AdminLibros() {
    const [libros, setLibros] = useState([])
    const [estado, setEstado] = useState("LOADING")
    const [filtros, setFiltros] = useState({ titulo: "", genero: "", page: 1 })

    const { getLibros } = useApiLibros()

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
    if (estado == "LOADING") contenido = <Loading />
    else if (estado == "ERROR") contenido = <MensajeError message="Error al traer los libros" />
    else if (libros.length == 0) contenido = <p className="text-secondary" >No se encontraron libros.</p>
    else contenido = (
        <div className="table-responsive" >
            <table className="table table-striped align-middle" >
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>Género</th>
                        <th>Año</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {libros.map(libro => <LibroFila key={libro._id} libro={libro} />)}
                </tbody>
            </table>
        </div>
    )

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3" >
                <h2 className="h4 m-0" >Libros</h2>
                <Link className="btn btn-primary" to="/admin/libros/nuevo" >+ Nuevo libro</Link>
            </div>
            <LibroFiltros filtros={filtros} onFiltrar={handleFiltrar} />
            {contenido}
            {estado == "READY" && (filtros.page > 1 || libros.length == LIMITE) &&
                <Paginacion page={filtros.page} hayMas={libros.length == LIMITE} onCambiar={handlePagina} />}
        </div>
    )
}
