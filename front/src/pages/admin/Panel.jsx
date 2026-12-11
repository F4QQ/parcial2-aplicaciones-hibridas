import { Link } from "react-router"
import { useUsuario } from "../../context/session.context"

const SECCIONES = [
    { titulo: "Libros", texto: "Cargar, editar y eliminar libros del catálogo.", ruta: "/admin/libros" },
    { titulo: "Autores", texto: "Gestionar los autores y sus datos.", ruta: "/admin/autores" },
    { titulo: "Usuarios", texto: "Ver los usuarios registrados, cambiar su rol o eliminarlos.", ruta: "/admin/usuarios" }
]

export default function Panel() {
    const usuario = useUsuario()

    return (
        <div>
            <p className="lead" >Hola {usuario?.name}, ¿qué querés administrar?</p>
            <div className="row g-3" >
                {SECCIONES.map(seccion => (
                    <div key={seccion.ruta} className="col-12 col-md-4" >
                        <div className="card h-100 shadow-sm" >
                            <div className="card-body" >
                                <h2 className="h5 card-title" >{seccion.titulo}</h2>
                                <p className="card-text text-secondary" >{seccion.texto}</p>
                                <Link className="btn btn-dark" to={seccion.ruta} >Ir a {seccion.titulo.toLowerCase()}</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
