export default function FormField({ label, id, error, children, className = "mb-3" }) {
    return (
        <div className={className} >
            <label className="form-label" htmlFor={id}>{label}</label>
            {children}
            {error && <div className="text-danger small mt-1" >{error.message}</div>}
        </div>
    )
}
