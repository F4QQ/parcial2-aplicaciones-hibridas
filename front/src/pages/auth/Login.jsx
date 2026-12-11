import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, Navigate, useNavigate } from "react-router"
import { loginSchema } from "../../schemas/usuario"
import { useApiAuth } from "../../services/auth.service"
import { useIsAdmin, useLogin, useUsuario } from "../../context/session.context"
import { notificarError } from "../../utils/notificar"
import FormField from "../../components/FormField"

export default function Login() {
    const navigate = useNavigate()
    const usuario = useUsuario()
    const { login } = useApiAuth()
    const loginSession = useLogin()
    const isAdmin = useIsAdmin()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({ resolver: zodResolver(loginSchema) })

    if (usuario?.token) return <Navigate to={isAdmin ? "/admin" : "/libros"} />

    const onSubmit = async (datos) => {
        try {
            const usuario = await login(datos)
            const destino = usuario.rol == "admin" ? "/admin" : "/libros"
            loginSession(usuario)
            navigate(destino)
        } catch (error) {
            notificarError("Usuario/Contraseña incorrecto", error)
        }
    }

    return (
        <div className="d-flex justify-content-center" >
            <div className="card shadow p-4 w-100" style={{ maxWidth: "460px" }} >
                <h2 className="text-center mb-4" >Iniciar sesión</h2>
                <form onSubmit={handleSubmit(onSubmit)} noValidate >
                    <FormField label="Email" id="email" error={errors.email} >
                        <input className={`form-control ${errors.email ? "is-invalid" : ""}`} type="email" id="email" autoComplete="email" {...register("email")} />
                    </FormField>
                    <FormField label="Contraseña" id="password" error={errors.password} >
                        <input className={`form-control ${errors.password ? "is-invalid" : ""}`} type="password" id="password" autoComplete="current-password" {...register("password")} />
                    </FormField>
                    <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting} >
                        {isSubmitting ? "Ingresando..." : "Ingresar"}
                    </button>
                </form>
                <p className="text-center mt-3 mb-0" >¿No tenés cuenta? <Link to="/register" >Registrate</Link></p>
            </div>
        </div>
    )
}
