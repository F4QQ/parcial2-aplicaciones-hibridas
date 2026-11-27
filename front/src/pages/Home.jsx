import { Link } from "react-router"
import { useIsAdmin, useUsuario } from "../context/session.context"

export default function Home() {
    const usuario = useUsuario()
    const isAdmin = useIsAdmin()

    return (
        <div className="py-5 text-center" >
            <h1 className="display-5 fw-bold" >📚 Biblioteca</h1>
            <p className="lead col-lg-8 mx-auto" >
                Catálogo de libros y autores. Explorá los libros, filtralos por género o título
                y conocé a sus autores.
            </p>
            {usuario?.token
                ? <div className="d-flex gap-2 justify-content-center" >
                    <Link className="btn btn-primary btn-lg" to="/libros" >Ver libros</Link>
                    <Link className="btn btn-outline-primary btn-lg" to="/autores" >Ver autores</Link>
                    {isAdmin && <Link className="btn btn-outline-warning btn-lg" to="/usuarios" >Usuarios</Link>}
                </div>
                : <div className="d-flex gap-2 justify-content-center" >
                    <Link className="btn btn-primary btn-lg" to="/login" >Ingresar</Link>
                    <Link className="btn btn-outline-primary btn-lg" to="/register" >Crear cuenta</Link>
                </div>
            }
        </div>
    )
}
