import { useState } from "react"

export default function UsuarioItem({ usuario, esYo, onAsignar, onEliminar }) {
    const [rol, setRol] = useState(usuario.rol ?? "user")
    const [confirmando, setConfirmando] = useState(false)

    return (
        <tr>
            <td>{usuario.name}</td>
            <td>{usuario.username}</td>
            <td>{usuario.email}</td>
            <td>
                <div className="d-flex gap-2" >
                    <select
                        className="form-select form-select-sm"
                        style={{ maxWidth: "130px" }}
                        aria-label={`Rol de ${usuario.name}`}
                        value={rol}
                        disabled={esYo}
                        onChange={(event) => setRol(event.target.value)}
                    >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                    </select>
                    <button
                        className="btn btn-sm btn-outline-primary"
                        disabled={esYo || rol == usuario.rol}
                        onClick={() => onAsignar(usuario, rol)}
                    >
                        Asignar
                    </button>
                </div>
            </td>
            <td className="text-nowrap" >
                {esYo
                    ? <span className="text-secondary small" >Sos vos</span>
                    : confirmando
                        ? <div className="d-flex gap-1" >
                            <button className="btn btn-sm btn-danger" onClick={() => onEliminar(usuario)} >Confirmar</button>
                            <button className="btn btn-sm btn-outline-secondary" onClick={() => setConfirmando(false)} >Cancelar</button>
                        </div>
                        : <button className="btn btn-sm btn-outline-danger" onClick={() => setConfirmando(true)} >Eliminar</button>
                }
            </td>
        </tr>
    )
}
