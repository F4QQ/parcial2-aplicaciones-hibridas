import { z } from "zod"

const anioActual = new Date().getFullYear()
const rutaImagen = /^\/img\/libros\/[\w.-]+$/

export const GENEROS = ["Novela", "Cuento", "Poesia", "Ensayo", "Fantasia", "Ciencia ficcion", "Policial", "Historia", "Infantil", "Otro"]

export const libroSchema = z.object({
    titulo: z.string("El campo titulo es obligatorio").trim().min(2, "Debe tener al menos 2 caracteres"),
    autor_id: z.string("El campo autor es obligatorio").regex(/^[a-f\d]{24}$/i, "Debe seleccionar un autor valido"),
    genero: z.enum(GENEROS, "Debe seleccionar un genero valido"),
    anio: z.number("El campo año es obligatorio")
        .int("Debe ser un numero entero")
        .min(0, "Debe ser un año valido")
        .max(anioActual, "No puede ser un año futuro"),
    paginas: z.number("El campo paginas es obligatorio")
        .int("Debe ser un numero entero")
        .positive("Debe ser un numero positivo"),
    sinopsis: z.string("El campo sinopsis es obligatorio")
        .trim()
        .min(10, "Debe tener al menos 10 caracteres")
        .max(2000, "No puede superar los 2000 caracteres"),
    portada: z.string()
        .trim()
        .refine(
            valor => valor == "" || rutaImagen.test(valor) || z.url({ protocol: /^https?$/ }).safeParse(valor).success,
            "Debe ser una URL valida (http o https)"
        )
        .optional()
}, "JSON invalido")
