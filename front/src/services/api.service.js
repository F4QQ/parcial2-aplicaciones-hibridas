export async function call(uri, method = "GET", body = undefined) {
    const url = import.meta.env.VITE_API_URL
    const token = JSON.parse(localStorage.getItem("usuario"))?.token
    const res = await fetch(url + uri, {
        method: method,
        headers: token
            ? { "Content-type": "application/json", authorization: "Bearer " + token }
            : { "Content-type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
    })

    const data = await res.json().catch(() => null)
    if (res.ok) return data

    const error = new Error(data?.message ?? "Error en la peticion")
    error.status = res.status
    error.errors = data?.errors ?? []
    throw error
}
