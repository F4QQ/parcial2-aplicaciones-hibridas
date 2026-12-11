import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router"
import { autorSchema } from "../../schemas/autor"
import FormField from "../FormField"

export default function AutorForm({ valoresIniciales, onSubmit, textoBoton = "Guardar" }) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(autorSchema),
        defaultValues: valoresIniciales ?? { nombre: "", nacionalidad: "", biografia: "" }
    })

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate >
            <FormField label="Nombre" id="nombre" error={errors.nombre} >
                <input className={`form-control ${errors.nombre ? "is-invalid" : ""}`} type="text" id="nombre" {...register("nombre")} />
            </FormField>
            <div className="row" >
                <FormField className="mb-3 col-12 col-md-6" label="Nacionalidad" id="nacionalidad" error={errors.nacionalidad} >
                    <input className={`form-control ${errors.nacionalidad ? "is-invalid" : ""}`} type="text" id="nacionalidad" {...register("nacionalidad")} />
                </FormField>
                <FormField className="mb-3 col-12 col-md-6" label="Año de nacimiento" id="nacimiento" error={errors.nacimiento} >
                    <input className={`form-control ${errors.nacimiento ? "is-invalid" : ""}`} type="number" id="nacimiento" {...register("nacimiento", { valueAsNumber: true })} />
                </FormField>
            </div>
            <FormField label="Biografía" id="biografia" error={errors.biografia} >
                <textarea className={`form-control ${errors.biografia ? "is-invalid" : ""}`} rows="4" id="biografia" {...register("biografia")} />
            </FormField>
            <div className="d-flex gap-2" >
                <button className="btn btn-primary" type="submit" disabled={isSubmitting} >
                    {isSubmitting ? "Guardando..." : textoBoton}
                </button>
                <Link className="btn btn-outline-secondary" to="/admin/autores" >Cancelar</Link>
            </div>
        </form>
    )
}
