import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useApiAutores } from "../../../services/autores.service"
import AutorFila from "../../../components/admin/AutorFila"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function AdminAutores() {
    const [autores, setAutores] = useState([])
    const [estado, setEstado] = useState("LOADING")

    const { getAutores } = useApiAutores()

    useEffect(() => {
        getAutores()
            .then(data => {
                setAutores(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [getAutores])

    let contenido
    if (estado == "LOADING") contenido = <Loading />
    else if (estado == "ERROR") contenido = <MensajeError message="Error al traer los autores" />
    else if (autores.length == 0) contenido = <p className="text-secondary" >Todavía no hay autores cargados.</p>
    else contenido = (
        <div className="table-responsive" >
            <table className="table table-striped align-middle" >
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Nacionalidad</th>
                        <th>Nacimiento</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {autores.map(autor => <AutorFila key={autor._id} autor={autor} />)}
                </tbody>
            </table>
        </div>
    )

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3" >
                <h2 className="h4 m-0" >Autores</h2>
                <Link className="btn btn-primary" to="/admin/autores/nuevo" >+ Nuevo autor</Link>
            </div>
            {contenido}
        </div>
    )
}
