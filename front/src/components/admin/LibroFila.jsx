import { Link } from "react-router"

export default function LibroFila({ libro }) {
    return (
        <tr>
            <td className="fw-semibold" >{libro.titulo}</td>
            <td>{libro.autor?.nombre}</td>
            <td><span className="badge text-bg-primary" >{libro.genero}</span></td>
            <td>{libro.anio}</td>
            <td className="text-nowrap" >
                <Link className="btn btn-sm btn-outline-primary me-1" to={`/libros/${libro._id}`} >Ver</Link>
                <Link className="btn btn-sm btn-outline-warning me-1" to={`/admin/libros/${libro._id}/editar`} >Editar</Link>
                <Link className="btn btn-sm btn-outline-danger" to={`/admin/libros/${libro._id}/eliminar`} >Eliminar</Link>
            </td>
        </tr>
    )
}
