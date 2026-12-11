import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useApiLibros } from "../../../services/libros.service"
import { useApiAutores } from "../../../services/autores.service"
import { notificarError, notificarOk } from "../../../utils/notificar"
import LibroForm from "../../../components/libros/LibroForm"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function EditarLibro() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [libro, setLibro] = useState(null)
    const [autores, setAutores] = useState([])
    const [estado, setEstado] = useState("LOADING")

    const { getLibroById, updateLibro } = useApiLibros()
    const { getAutores } = useApiAutores()

    useEffect(() => {
        Promise.all([getLibroById(id), getAutores()])
            .then(([libro, autores]) => {
                setLibro(libro)
                setAutores(autores)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id, getLibroById, getAutores])

    const onSubmit = async (datos) => {
        try {
            await updateLibro(id, datos)
            notificarOk("Libro actualizado")
            navigate("/admin/libros")
        } catch (error) {
            notificarError("No se pudo guardar el libro", error)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Libro no encontrado" />

    const valoresIniciales = {
        titulo: libro.titulo,
        autor_id: libro.autor?._id ?? "",
        genero: libro.genero,
        anio: libro.anio,
        paginas: libro.paginas,
        sinopsis: libro.sinopsis,
        portada: libro.portada ?? ""
    }

    return (
        <div className="mx-auto" style={{ maxWidth: "760px" }} >
            <h2 className="h4 mb-3" >Editar libro</h2>
            <LibroForm valoresIniciales={valoresIniciales} autores={autores} onSubmit={onSubmit} textoBoton="Guardar cambios" />
        </div>
    )
}
