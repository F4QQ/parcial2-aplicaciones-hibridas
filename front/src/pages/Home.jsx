import { Link } from "react-router"
import { useIsAdmin } from "../context/session.context"

export default function Home() {
    const isAdmin = useIsAdmin()

    return (
        <div className="py-5 text-center" >
            <h1 className="display-5 fw-bold" >📚 Biblioteca</h1>
            <p className="lead col-lg-8 mx-auto" >
                Catálogo de libros y autores. Explorá los libros, filtralos por género o título
                y conocé a sus autores.
            </p>
            <div className="d-flex flex-wrap gap-2 justify-content-center" >
                <Link className="btn btn-primary btn-lg" to="/libros" >Ver libros</Link>
                <Link className="btn btn-outline-primary btn-lg" to="/autores" >Ver autores</Link>
                {isAdmin && <Link className="btn btn-warning btn-lg" to="/admin" >Ir a la administración</Link>}
            </div>
        </div>
    )
}
