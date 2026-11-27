export async function call(uri, method = "GET", body = undefined) {
    const url = import.meta.env.VITE_API_URL
    const res = await fetch(url + uri, {
        method: method,
        headers: {
            "Content-type": "application/json",
            authorization: "Bearer " + JSON.parse(localStorage.getItem("usuario"))?.token
        },
        body: body ? JSON.stringify(body) : undefined
    })

    const data = await res.json().catch(() => null)
    if (res.ok) return data

    const error = new Error(data?.message ?? "Error en la peticion")
    error.status = res.status
    error.errors = data?.errors ?? []
    throw error
}
