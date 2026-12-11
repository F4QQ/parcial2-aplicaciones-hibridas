import { Outlet } from "react-router"
import AdminNav from "./AdminNav"

export default function AdminLayout() {
    return (
        <div>
            <div className="d-flex align-items-center gap-2 mb-3" >
                <h1 className="h3 m-0" >Administración</h1>
                <span className="badge text-bg-warning" >BackOffice</span>
            </div>
            <AdminNav />
            <div className="pt-4" >
                <Outlet />
            </div>
        </div>
    )
}
