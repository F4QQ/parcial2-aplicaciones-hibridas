import { useEffect, useState } from "react"
import { useApiUsuarios } from "../../../services/usuarios.service"
import { useUsuario } from "../../../context/session.context"
import { notificarError, notificarOk } from "../../../utils/notificar"
import UsuarioItem from "../../../components/usuarios/UsuarioItem"
import Loading from "../../../components/Loading"
import MensajeError from "../../../components/MensajeError"

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [estado, setEstado] = useState("LOADING")
    const yo = useUsuario()

    const { getUsuarios, cambiarRol, deleteUsuario } = useApiUsuarios()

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

    const handleEliminar = async (usuario) => {
        try {
            await deleteUsuario(usuario._id)
            setUsuarios(usuarios.filter(u => u._id != usuario._id))
            notificarOk(`Usuario ${usuario.name} eliminado`)
        } catch (error) {
            notificarError("No se pudo eliminar el usuario", error)
        }
    }

    if (estado == "LOADING") return <Loading />
    if (estado == "ERROR") return <MensajeError message="Error al traer los usuarios" />

    return (
        <div>
            <h2 className="h4 mb-3" >Usuarios</h2>
            <div className="table-responsive" >
                <table className="table table-striped align-middle" >
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Usuario</th>
                            <th>Email</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map(usuario => (
                            <UsuarioItem
                                key={usuario._id}
                                usuario={usuario}
                                esYo={usuario._id == yo?._id}
                                onAsignar={handleAsignar}
                                onEliminar={handleEliminar}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
