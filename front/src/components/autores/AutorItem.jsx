import { Link } from "react-router"

export default function AutorItem({ autor, isAdmin }) {
    return (
        <tr>
            <td className="fw-semibold" >{autor.nombre}</td>
            <td>{autor.nacionalidad}</td>
            <td>{autor.nacimiento}</td>
            <td className="text-nowrap" >
                <Link className="btn btn-sm btn-outline-primary mx-1" to={`/autores/${autor._id}`} >Ver</Link>
                {isAdmin && <>
                    <Link className="btn btn-sm btn-outline-warning mx-1" to={`/autores/${autor._id}/editar`} >Editar</Link>
                    <Link className="btn btn-sm btn-outline-danger mx-1" to={`/autores/${autor._id}/eliminar`} >Eliminar</Link>
                </>}
            </td>
        </tr>
    )
}
