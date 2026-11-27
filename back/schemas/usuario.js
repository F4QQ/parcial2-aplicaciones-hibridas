import { z } from "zod"

export const usuarioSchema = z.object({
    name: z.string("El campo nombre es obligatorio").trim().min(3, "Debe tener al menos 3 caracteres"),
    username: z.string("El campo username es obligatorio").trim().min(3, "Debe tener al menos 3 caracteres"),
    email: z.email("El campo email es obligatorio y tiene que ser un mail valido"),
    password: z.string("El campo contraseña es obligatorio")
        .min(8, "La contraseña debe tener al menos 8 caracteres")
        .regex(/[A-Z]/, "Debe tener una letra mayuscula")
        .regex(/[a-z]/, "Debe tener una letra minuscula")
        .regex(/[0-9]/, "Debe tener un numero")
        .regex(/[@#!~%/()=]/, "Debe tener un simbolo @#!~%/()="),
    passwordConfirm: z.string("Es obligatorio confirmar la contraseña")
}, "JSON invalido")
    .refine((data) => data.password == data.passwordConfirm, {
        error: "Las contraseñas no coinciden",
        path: ["passwordConfirm"],
    })

export const loginSchema = z.object({
    email: z.email("Tiene que ser un mail valido"),
    password: z.string("El campo contraseña es obligatorio").min(1, "El campo contraseña es obligatorio")
}, "JSON invalido")

export const rolSchema = z.object({
    rol: z.enum(["user", "admin"], "El rol debe ser user o admin")
}, "JSON invalido")
