import { Link } from "react-router"
import { useIsAdmin, useUsuario } from "../context/session.context"

export default function Nav() {
    const usuario = useUsuario()
    const isAdmin = useIsAdmin()

    return (
        <nav className="navbar navbar-expand-md bg-dark" data-bs-theme="dark" >
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">📚 Biblioteca</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Abrir menu">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/libros">Libros</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/autores">Autores</Link>
                        </li>
                        {isAdmin && <li className="nav-item">
                            <Link className="nav-link text-warning" to="/admin">Administración</Link>
                        </li>}
                    </ul>
                    <ul className="navbar-nav">
                        {usuario?.token
                            ? <>
                                <li className="nav-item">
                                    <span className="nav-link disabled" >
                                        {usuario.name} {isAdmin && <span className="badge text-bg-warning ms-1" >admin</span>}
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/logout">Salir</Link>
                                </li>
                            </>
                            : <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Ingresar</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">Registrarse</Link>
                                </li>
                            </>
                        }
                    </ul>
                </div>
            </div>
        </nav>
    )
}
