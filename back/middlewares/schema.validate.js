export function validateSchema(schema) {
    return async (req, res, next) => {
        try {
            req.body = await schema.parseAsync(req.body ?? {})
            next()
        } catch (errors) {
            const messages = errors.issues.map(error => `${error.path.length > 0 ? error.path.join(".") : "JSON"}: ${error.message}`)
            res.status(400).json({ message: "Datos invalidos", errors: messages })
        }
    }
}
