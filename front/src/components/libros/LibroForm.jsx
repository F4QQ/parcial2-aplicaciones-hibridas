import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router"
import { libroSchema, GENEROS } from "../../schemas/libro"
import FormField from "../FormField"

export default function LibroForm({ valoresIniciales, autores, onSubmit, textoBoton = "Guardar" }) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(libroSchema),
        defaultValues: valoresIniciales ?? { titulo: "", autor_id: "", genero: "", sinopsis: "", portada: "" }
    })

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate >
            <FormField label="Título" id="titulo" error={errors.titulo} >
                <input className={`form-control ${errors.titulo ? "is-invalid" : ""}`} type="text" id="titulo" {...register("titulo")} />
            </FormField>
            <div className="row" >
                <FormField className="mb-3 col-12 col-md-6" label="Autor" id="autor_id" error={errors.autor_id} >
                    <select className={`form-select ${errors.autor_id ? "is-invalid" : ""}`} id="autor_id" {...register("autor_id")} >
                        <option value="" >Seleccionar autor</option>
                        {autores.map(autor => <option key={autor._id} value={autor._id} >{autor.nombre}</option>)}
                    </select>
                </FormField>
                <FormField className="mb-3 col-12 col-md-6" label="Género" id="genero" error={errors.genero} >
                    <select className={`form-select ${errors.genero ? "is-invalid" : ""}`} id="genero" {...register("genero")} >
                        <option value="" >Seleccionar género</option>
                        {GENEROS.map(genero => <option key={genero} value={genero} >{genero}</option>)}
                    </select>
                </FormField>
            </div>
            <div className="row" >
                <FormField className="mb-3 col-12 col-md-6" label="Año de publicación" id="anio" error={errors.anio} >
                    <input className={`form-control ${errors.anio ? "is-invalid" : ""}`} type="number" id="anio" {...register("anio", { valueAsNumber: true })} />
                </FormField>
                <FormField className="mb-3 col-12 col-md-6" label="Páginas" id="paginas" error={errors.paginas} >
                    <input className={`form-control ${errors.paginas ? "is-invalid" : ""}`} type="number" id="paginas" {...register("paginas", { valueAsNumber: true })} />
                </FormField>
            </div>
            <FormField label="Sinopsis" id="sinopsis" error={errors.sinopsis} >
                <textarea className={`form-control ${errors.sinopsis ? "is-invalid" : ""}`} rows="4" id="sinopsis" {...register("sinopsis")} />
            </FormField>
            <FormField label="URL de la portada (opcional)" id="portada" error={errors.portada} >
                <input className={`form-control ${errors.portada ? "is-invalid" : ""}`} type="url" id="portada" placeholder="https://..." {...register("portada")} />
            </FormField>
            <div className="d-flex gap-2" >
                <button className="btn btn-primary" type="submit" disabled={isSubmitting} >
                    {isSubmitting ? "Guardando..." : textoBoton}
                </button>
                <Link className="btn btn-outline-secondary" to="/admin/libros" >Cancelar</Link>
            </div>
        </form>
    )
}
