const SERVIDOR = new URL(import.meta.env.VITE_API_URL).origin

export default function Portada({ libro, alto = "220px" }) {
    if (libro.portada) {
        const src = libro.portada.startsWith("/") ? SERVIDOR + libro.portada : libro.portada
        return <img src={src} alt={`Portada de ${libro.titulo}`} className="w-100 rounded bg-body-tertiary" style={{ height: alto, objectFit: "contain" }} />
    }
    return (
        <div className="w-100 rounded bg-secondary-subtle d-flex align-items-center justify-content-center text-center p-3" style={{ height: alto }} >
            <span className="fw-semibold text-secondary" >{libro.titulo}</span>
        </div>
    )
}
