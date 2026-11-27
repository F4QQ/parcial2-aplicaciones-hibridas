import { Link } from "react-router"
import Portada from "./Portada"

export default function LibroDetalle({ libro }) {
    return (
        <div className="row g-4" >
            <div className="col-12 col-md-4" >
                <Portada libro={libro} alto="360px" />
            </div>
            <div className="col-12 col-md-8" >
                <h2>{libro.titulo}</h2>
                <p className="lead" >
                    de <Link to={`/autores/${libro.autor?._id}`} >{libro.autor?.nombre}</Link>
                </p>
                <p><span className="badge text-bg-primary" >{libro.genero}</span></p>
                <dl className="row" >
                    <dt className="col-sm-3" >Año</dt>
                    <dd className="col-sm-9" >{libro.anio}</dd>
                    <dt className="col-sm-3" >Páginas</dt>
                    <dd className="col-sm-9" >{libro.paginas}</dd>
                    {libro.creado_por && <>
                        <dt className="col-sm-3" >Cargado por</dt>
                        <dd className="col-sm-9" >{libro.creado_por.username}</dd>
                    </>}
                </dl>
                <h3 className="h5" >Sinopsis</h3>
                <p>{libro.sinopsis}</p>
            </div>
        </div>
    )
}
