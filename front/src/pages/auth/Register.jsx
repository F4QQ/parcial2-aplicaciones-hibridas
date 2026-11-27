import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router"
import { usuarioSchema } from "../../schemas/usuario"
import { useApiAuth } from "../../services/auth.service"
import { notificarError, notificarOk } from "../../utils/notificar"
import FormField from "../../components/FormField"

export default function Register() {
    const navigate = useNavigate()
    const { register: apiRegister } = useApiAuth()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({ resolver: zodResolver(usuarioSchema), criteriaMode: "all" })

    const onSubmit = async (usuario) => {
        try {
            await apiRegister(usuario)
            notificarOk("Usuario creado correctamente. Ya podés ingresar.")
            navigate("/login")
        } catch (error) {
            notificarError("No se pudo guardar el usuario", error)
        }
    }

    const erroresPassword = errors.password?.types
        ? Object.values(errors.password.types).flat()
        : []

    return (
        <div className="d-flex justify-content-center" >
            <div className="card shadow p-4 w-100" style={{ maxWidth: "520px" }} >
                <h2 className="text-center mb-4" >Crear cuenta</h2>
                <form onSubmit={handleSubmit(onSubmit)} noValidate >
                    <FormField label="Email" id="email" error={errors.email} >
                        <input className={`form-control ${errors.email ? "is-invalid" : ""}`} type="email" id="email" autoComplete="email" {...register("email")} />
                    </FormField>
                    <FormField label="Nombre" id="name" error={errors.name} >
                        <input className={`form-control ${errors.name ? "is-invalid" : ""}`} type="text" id="name" autoComplete="name" {...register("name")} />
                    </FormField>
                    <FormField label="Nombre de usuario" id="username" error={errors.username} >
                        <input className={`form-control ${errors.username ? "is-invalid" : ""}`} type="text" id="username" autoComplete="username" {...register("username")} />
                    </FormField>
                    <div className="mb-3" >
                        <label className="form-label" htmlFor="password" >Contraseña</label>
                        <input className={`form-control ${errors.password ? "is-invalid" : ""}`} type="password" id="password" autoComplete="new-password" {...register("password")} />
                        {erroresPassword.map((mensaje, index) =>
                            <div key={index} className="text-danger small mt-1" >{mensaje}</div>)}
                    </div>
                    <FormField label="Confirmar contraseña" id="passwordConfirm" error={errors.passwordConfirm} >
                        <input className={`form-control ${errors.passwordConfirm ? "is-invalid" : ""}`} type="password" id="passwordConfirm" autoComplete="new-password" {...register("passwordConfirm")} />
                    </FormField>
                    <button disabled={isSubmitting} type="submit" className="btn btn-primary w-100" >
                        {isSubmitting ? "Creando..." : "Registrarme"}
                    </button>
                </form>
                <p className="text-center mt-3 mb-0" >¿Ya tenés cuenta? <Link to="/login" >Ingresá</Link></p>
            </div>
        </div>
    )
}
