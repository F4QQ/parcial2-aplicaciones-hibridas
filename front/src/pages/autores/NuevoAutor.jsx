import { useNavigate } from "react-router"
import { useApiAutores } from "../../services/autores.service"
import { notificarError, notificarOk } from "../../utils/notificar"
import AutorForm from "../../components/autores/AutorForm"

export default function NuevoAutor() {
    const navigate = useNavigate()
    const { createAutor } = useApiAutores()

    const onSubmit = async (autor) => {
        try {
            const nuevo = await createAutor(autor)
            notificarOk("Autor creado")
            navigate("/autores/" + nuevo._id)
        } catch (error) {
            notificarError("No se pudo guardar el autor", error)
        }
    }

    return (
        <div className="mx-auto" style={{ maxWidth: "760px" }} >
            <h1 className="h2 mb-3" >Nuevo autor</h1>
            <AutorForm onSubmit={onSubmit} textoBoton="Crear autor" />
        </div>
    )
}
