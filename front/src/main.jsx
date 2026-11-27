import { StrictMode, lazy, Suspense } from "react"
import { createRoot } from "react-dom/client"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { SessionProvider } from "./context/session.context"
import Layout from "./components/Layout"
import ProtectedRoute from "./components/ProtectedRoute"
import Loading from "./components/Loading"

const Home = lazy(() => import("./pages/Home"))
const NotFound = lazy(() => import("./pages/NotFound"))
const Login = lazy(() => import("./pages/auth/Login"))
const Register = lazy(() => import("./pages/auth/Register"))
const Logout = lazy(() => import("./pages/auth/Logout"))
const Libros = lazy(() => import("./pages/libros/Libros"))
const DetalleLibro = lazy(() => import("./pages/libros/DetalleLibro"))
const NuevoLibro = lazy(() => import("./pages/libros/NuevoLibro"))
const EditarLibro = lazy(() => import("./pages/libros/EditarLibro"))
const EliminarLibro = lazy(() => import("./pages/libros/EliminarLibro"))
const Autores = lazy(() => import("./pages/autores/Autores"))
const DetalleAutor = lazy(() => import("./pages/autores/DetalleAutor"))
const NuevoAutor = lazy(() => import("./pages/autores/NuevoAutor"))
const EditarAutor = lazy(() => import("./pages/autores/EditarAutor"))
const EliminarAutor = lazy(() => import("./pages/autores/EliminarAutor"))
const Usuarios = lazy(() => import("./pages/usuarios/Usuarios"))

const TODOS = ["user", "admin"]
const ADMIN = ["admin"]

function pagina(Componente, roles) {
    const elemento = roles
        ? <ProtectedRoute rol={roles} element={<Componente />} />
        : <Componente />
    return <Suspense fallback={<Loading />} >{elemento}</Suspense>
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: pagina(Home) },
      { path: "/login", element: pagina(Login) },
      { path: "/register", element: pagina(Register) },
      { path: "/logout", element: pagina(Logout) },

      { path: "/libros", element: pagina(Libros, TODOS) },
      { path: "/libros/nuevo", element: pagina(NuevoLibro, ADMIN) },
      { path: "/libros/:id", element: pagina(DetalleLibro, TODOS) },
      { path: "/libros/:id/editar", element: pagina(EditarLibro, ADMIN) },
      { path: "/libros/:id/eliminar", element: pagina(EliminarLibro, ADMIN) },

      { path: "/autores", element: pagina(Autores, TODOS) },
      { path: "/autores/nuevo", element: pagina(NuevoAutor, ADMIN) },
      { path: "/autores/:id", element: pagina(DetalleAutor, TODOS) },
      { path: "/autores/:id/editar", element: pagina(EditarAutor, ADMIN) },
      { path: "/autores/:id/eliminar", element: pagina(EliminarAutor, ADMIN) },

      { path: "/usuarios", element: pagina(Usuarios, ADMIN) },

      { path: "*", element: pagina(NotFound) }
    ]
  }
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SessionProvider>
      <RouterProvider router={router} />
    </SessionProvider>
  </StrictMode>,
)
