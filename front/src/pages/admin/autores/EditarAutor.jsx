import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useApiAutores } from "../../../services/autores.service"
import { notificarError, notificarOk } from "../../../utils/notificar"
import AutorForm from "../../../components/autores/AutorForm"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function EditarAutor() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [autor, setAutor] = useState(null)
    const [estado, setEstado] = useState("LOADING")

    const { getAutorById, updateAutor } = useApiAutores()

    useEffect(() => {
        getAutorById(id)
            .then(data => {
                setAutor(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id, getAutorById])

    const onSubmit = async (datos) => {
        try {
            await updateAutor(id, datos)
            notificarOk("Autor actualizado")
            navigate("/admin/autores")
        } catch (error) {
            notificarError("No se pudo guardar el autor", error)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Autor no encontrado" />

    const valoresIniciales = {
        nombre: autor.nombre,
        nacionalidad: autor.nacionalidad,
        nacimiento: autor.nacimiento,
        biografia: autor.biografia
    }

    return (
        <div className="mx-auto" style={{ maxWidth: "760px" }} >
            <h2 className="h4 mb-3" >Editar autor</h2>
            <AutorForm valoresIniciales={valoresIniciales} onSubmit={onSubmit} textoBoton="Guardar cambios" />
        </div>
    )
}
