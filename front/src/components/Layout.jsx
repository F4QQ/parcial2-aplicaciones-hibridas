import { Outlet } from "react-router"
import { Bounce, ToastContainer } from "react-toastify"
import Nav from "./Nav"

export default function Layout() {
    return (
        <div className="d-flex flex-column min-vh-100" >
            <Nav />
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
                transition={Bounce}
            />
            <main className="container py-4 flex-grow-1" >
                <Outlet />
            </main>
            <footer className="bg-body-tertiary text-center text-secondary small py-3" >
                Biblioteca · Parcial 2 · Aplicaciones Híbridas
            </footer>
        </div>
    )
}
