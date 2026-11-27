import { Link } from "react-router"
import Portada from "./Portada"

export default function LibroItem({ libro, isAdmin }) {
    return (
        <div className="col-12 col-sm-6 col-lg-4" >
            <div className="card h-100 shadow-sm" >
                <div className="p-2" ><Portada libro={libro} alto="260px" /></div>
                <div className="card-body" >
                    <h3 className="h5 card-title mb-1" >{libro.titulo}</h3>
                    <p className="card-text text-secondary mb-2" >{libro.autor?.nombre} · {libro.anio}</p>
                    <span className="badge text-bg-primary" >{libro.genero}</span>
                </div>
                <div className="card-footer bg-transparent d-flex gap-1" >
                    <Link className="btn btn-sm btn-outline-primary" to={`/libros/${libro._id}`} >Ver</Link>
                    {isAdmin && <>
                        <Link className="btn btn-sm btn-outline-warning" to={`/libros/${libro._id}/editar`} >Editar</Link>
                        <Link className="btn btn-sm btn-outline-danger" to={`/libros/${libro._id}/eliminar`} >Eliminar</Link>
                    </>}
                </div>
            </div>
        </div>
    )
}
