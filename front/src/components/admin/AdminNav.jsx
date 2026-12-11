import { Link } from "react-router"

export default function AdminNav() {
    return (
        <div className="d-flex flex-wrap gap-2 border-bottom pb-3" >
            <Link className="btn btn-sm btn-outline-dark" to="/admin" >Panel</Link>
            <Link className="btn btn-sm btn-outline-dark" to="/admin/libros" >Libros</Link>
            <Link className="btn btn-sm btn-outline-dark" to="/admin/autores" >Autores</Link>
            <Link className="btn btn-sm btn-outline-dark" to="/admin/usuarios" >Usuarios</Link>
        </div>
    )
}
