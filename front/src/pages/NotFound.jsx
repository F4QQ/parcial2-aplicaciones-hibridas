import { Link } from "react-router"

export default function NotFound() {
    return (
        <div className="text-center py-5" >
            <h1 className="display-6" >Página no encontrada</h1>
            <Link to="/" >Volver al inicio</Link>
        </div>
    )
}
