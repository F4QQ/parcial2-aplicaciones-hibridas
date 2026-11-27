export default function Paginacion({ page, hayMas, onCambiar }) {
    return (
        <nav className="d-flex justify-content-center align-items-center gap-3 mt-4" aria-label="Paginación" >
            <button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => onCambiar(page - 1)} >
                ← Anterior
            </button>
            <span>Página {page}</span>
            <button className="btn btn-outline-secondary" disabled={!hayMas} onClick={() => onCambiar(page + 1)} >
                Siguiente →
            </button>
        </nav>
    )
}
