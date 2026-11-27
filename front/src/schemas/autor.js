import { z } from "zod"

const anioActual = new Date().getFullYear()

export const autorSchema = z.object({
    nombre: z.string("El campo nombre es obligatorio").trim().min(3, "Debe tener al menos 3 caracteres"),
    nacionalidad: z.string("El campo nacionalidad es obligatorio").trim().min(3, "Debe tener al menos 3 caracteres"),
    nacimiento: z.number("El campo año de nacimiento es obligatorio")
        .int("Debe ser un numero entero")
        .min(0, "Debe ser un año valido")
        .max(anioActual, "No puede ser un año futuro"),
    biografia: z.string("El campo biografia es obligatorio")
        .trim()
        .min(10, "Debe tener al menos 10 caracteres")
        .max(1000, "No puede superar los 1000 caracteres")
}, "JSON invalido")
