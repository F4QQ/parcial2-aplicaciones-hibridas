import { useEffect, useState } from "react"
import { useApiUsuarios } from "../../services/usuarios.service"
import { useUsuario } from "../../context/session.context"
import { notificarError, notificarOk } from "../../utils/notificar"
import UsuarioItem from "../../components/usuarios/UsuarioItem"
import Loading from "../../components/Loading"
import MensajeError from "../../components/MensajeError"

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [estado, setEstado] = useState("LOADING")
    const yo = useUsuario()

    const { getUsuarios, cambiarRol } = useApiUsuarios()

    useEffect(() => {
        getUsuarios()
            .then(data => {
                setUsuarios(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [getUsuarios])

    const handleAsignar = async (usuario, rol) => {
        try {
            const actualizado = await cambiarRol(usuario._id, rol)
            setUsuarios(usuarios.map(u => u._id == actualizado._id ? actualizado : u))
            notificarOk(`Rol de ${usuario.name} cambiado a ${rol}`)
        } catch (error) {
            notificarError("No se pudo asignar el rol", error)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Error al traer los usuarios" />

    return (
        <div>
            <h1 className="h2 mb-3" >Usuarios</h1>
            <div className="table-responsive" >
                <table className="table table-striped align-middle" >
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Usuario</th>
                            <th>Email</th>
                            <th>Rol</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map(usuario => (
                            <UsuarioItem
                                key={usuario._id}
                                usuario={usuario}
                                esYo={usuario._id == yo?._id}
                                onAsignar={handleAsignar}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
