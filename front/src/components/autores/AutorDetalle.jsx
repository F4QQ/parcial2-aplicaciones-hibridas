import { Link } from "react-router"

export default function AutorDetalle({ autor, libros }) {
    return (
        <div>
            <h2>{autor.nombre}</h2>
            <p className="text-secondary" >{autor.nacionalidad} · Nacido en {autor.nacimiento}</p>
            <p>{autor.biografia}</p>
            <h3 className="h5 mt-4" >Libros ({libros.length})</h3>
            {libros.length == 0
                ? <p className="text-secondary" >Este autor todavía no tiene libros cargados.</p>
                : <ul className="list-group" >
                    {libros.map(libro => (
                        <li key={libro._id} className="list-group-item d-flex justify-content-between align-items-center" >
                            <Link to={`/libros/${libro._id}`} >{libro.titulo}</Link>
                            <span className="text-secondary small" >{libro.anio} · {libro.genero}</span>
                        </li>
                    ))}
                </ul>
            }
        </div>
    )
}
