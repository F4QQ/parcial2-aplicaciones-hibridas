import { Link } from "react-router"

export default function AutorFila({ autor }) {
    return (
        <tr>
            <td className="fw-semibold" >{autor.nombre}</td>
            <td>{autor.nacionalidad}</td>
            <td>{autor.nacimiento}</td>
            <td className="text-nowrap" >
                <Link className="btn btn-sm btn-outline-primary me-1" to={`/autores/${autor._id}`} >Ver</Link>
                <Link className="btn btn-sm btn-outline-warning me-1" to={`/admin/autores/${autor._id}/editar`} >Editar</Link>
                <Link className="btn btn-sm btn-outline-danger" to={`/admin/autores/${autor._id}/eliminar`} >Eliminar</Link>
            </td>
        </tr>
    )
}
