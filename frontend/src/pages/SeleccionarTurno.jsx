import { useNavigate } from "react-router"

export const SeleccionarTurno = () => {
    const navigate = useNavigate();
  return (
    <div className="container mt-4">
        <div className="alert alert-info text-center p-4 shadow-sm rounded-4">
            <i className="bi bi-info-circle fs-3 mb-3 d-block text-primary"></i>
            <h4 className="alert-heading">Seleccionar Turno a Modificar</h4>
            <p className="mb-0">
                Para Modificar un Turno primero tienes que seleccionarlo!!!
                Selecciona un Turno para modificarlo usando el <i className="bi bi-pencil"></i> de 
                la columna Acciones de la Tabla.
            </p>
            <button type="button" className='btn btn-primary mt-3' onClick={() => navigate("/turnos")}> Seleccionar Turno</button>
        </div>
    </div>
  )
}
