import { Link } from "react-router"

export default function AutorItem({ autor }) {
    return (
        <tr>
            <td className="fw-semibold" >{autor.nombre}</td>
            <td>{autor.nacionalidad}</td>
            <td>{autor.nacimiento}</td>
            <td className="text-nowrap" >
                <Link className="btn btn-sm btn-outline-primary" to={`/autores/${autor._id}`} >Ver</Link>
            </td>
        </tr>
    )
}
