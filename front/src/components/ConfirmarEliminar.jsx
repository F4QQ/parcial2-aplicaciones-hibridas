import { Link } from "react-router"

export default function ConfirmarEliminar({ titulo, children, onConfirm, volver, eliminando }) {
    return (
        <div className="card border-danger shadow-sm mx-auto" style={{ maxWidth: "600px" }} >
            <div className="card-body" >
                <h2 className="h4 card-title text-danger" >{titulo}</h2>
                <div className="my-3" >{children}</div>
                <p className="fw-semibold" >¿Seguro que querés eliminarlo?</p>
                <div className="d-flex gap-2" >
                    <button className="btn btn-danger" onClick={onConfirm} disabled={eliminando} >
                        {eliminando ? "Eliminando..." : "Eliminar"}
                    </button>
                    <Link className="btn btn-outline-secondary" to={volver} >Cancelar</Link>
                </div>
            </div>
        </div>
    )
}
