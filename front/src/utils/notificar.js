import { Bounce, toast } from "react-toastify"

const opciones = {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Bounce,
}

export function notificarOk(mensaje) {
    toast.success(mensaje, opciones)
}

export function notificarError(mensaje, error) {
    const detalle = error?.errors?.length ? " " + error.errors.join(" | ") : ""
    toast.error((error?.message ?? mensaje) + detalle, opciones)
}
