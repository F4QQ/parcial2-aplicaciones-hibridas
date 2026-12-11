import { StrictMode, lazy, Suspense } from "react"
import { createRoot } from "react-dom/client"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { SessionProvider } from "./context/session.context"
import Layout from "./components/Layout"
import AdminLayout from "./components/admin/AdminLayout"
import PrivateRoute from "./components/PrivateRoute"
import Loading from "./components/Loading"

const Home = lazy(() => import("./pages/Home"))
const NotFound = lazy(() => import("./pages/NotFound"))
const Login = lazy(() => import("./pages/auth/Login"))
const Register = lazy(() => import("./pages/auth/Register"))
const Logout = lazy(() => import("./pages/auth/Logout"))
const Libros = lazy(() => import("./pages/libros/Libros"))
const DetalleLibro = lazy(() => import("./pages/libros/DetalleLibro"))
const Autores = lazy(() => import("./pages/autores/Autores"))
const DetalleAutor = lazy(() => import("./pages/autores/DetalleAutor"))

const Panel = lazy(() => import("./pages/admin/Panel"))
const AdminLibros = lazy(() => import("./pages/admin/libros/AdminLibros"))
const NuevoLibro = lazy(() => import("./pages/admin/libros/NuevoLibro"))
const EditarLibro = lazy(() => import("./pages/admin/libros/EditarLibro"))
const EliminarLibro = lazy(() => import("./pages/admin/libros/EliminarLibro"))
const AdminAutores = lazy(() => import("./pages/admin/autores/AdminAutores"))
const NuevoAutor = lazy(() => import("./pages/admin/autores/NuevoAutor"))
const EditarAutor = lazy(() => import("./pages/admin/autores/EditarAutor"))
const EliminarAutor = lazy(() => import("./pages/admin/autores/EliminarAutor"))
const Usuarios = lazy(() => import("./pages/admin/usuarios/Usuarios"))

const ADMIN = ["admin"]

function pagina(Componente) {
    return <Suspense fallback={<Loading />} ><Componente /></Suspense>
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

      { path: "/libros", element: pagina(Libros) },
      { path: "/libros/:id", element: pagina(DetalleLibro) },
      { path: "/autores", element: pagina(Autores) },
      { path: "/autores/:id", element: pagina(DetalleAutor) },

      {
        path: "/admin",
        element: <PrivateRoute rol={ADMIN} element={<AdminLayout />} />,
        children: [
          { path: "/admin", element: pagina(Panel) },
          { path: "/admin/libros", element: pagina(AdminLibros) },
          { path: "/admin/libros/nuevo", element: pagina(NuevoLibro) },
          { path: "/admin/libros/:id/editar", element: pagina(EditarLibro) },
          { path: "/admin/libros/:id/eliminar", element: pagina(EliminarLibro) },
          { path: "/admin/autores", element: pagina(AdminAutores) },
          { path: "/admin/autores/nuevo", element: pagina(NuevoAutor) },
          { path: "/admin/autores/:id/editar", element: pagina(EditarAutor) },
          { path: "/admin/autores/:id/eliminar", element: pagina(EliminarAutor) },
          { path: "/admin/usuarios", element: pagina(Usuarios) }
        ]
      },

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
