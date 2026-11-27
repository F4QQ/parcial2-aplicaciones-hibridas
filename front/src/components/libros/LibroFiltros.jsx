import { useState } from "react"
import { GENEROS } from "../../schemas/libro"

export default function LibroFiltros({ filtros, onFiltrar }) {
    const [titulo, setTitulo] = useState(filtros.titulo)

    const handleSubmit = (event) => {
        event.preventDefault()
        onFiltrar({ ...filtros, titulo: titulo.trim() })
    }

    return (
        <form className="row g-2 mb-4" onSubmit={handleSubmit} role="search" >
            <div className="col-12 col-md-6" >
                <input
                    className="form-control"
                    type="search"
                    placeholder="Buscar por título"
                    aria-label="Buscar por título"
                    value={titulo}
                    onChange={(event) => setTitulo(event.target.value)}
                />
            </div>
            <div className="col-8 col-md-4" >
                <select
                    className="form-select"
                    aria-label="Filtrar por género"
                    value={filtros.genero}
                    onChange={(event) => onFiltrar({ ...filtros, titulo: titulo.trim(), genero: event.target.value })}
                >
                    <option value="" >Todos los géneros</option>
                    {GENEROS.map(genero => <option key={genero} value={genero} >{genero}</option>)}
                </select>
            </div>
            <div className="col-4 col-md-2 d-grid" >
                <button className="btn btn-outline-primary" type="submit" >Buscar</button>
            </div>
        </form>
    )
}
