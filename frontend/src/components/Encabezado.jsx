import { NavLink } from "react-router";

function Encabezado() {
  return (
    <header className="bg-dark text-white py-3 mb-4">
      <div className="ccontainer py-5 h-100 position-relative">
        <div className="usuario-pill">
          <i className="bi bi-person-circle"></i>
          <span>Nombre Apellido</span>
        </div>
        <nav className="mt-3">
          <ul
            className="nav nav-pills nav-fill gap-2 p-1 small bg-primary rounded-5 shadow-sm justify-content-center"
            id="pillNav"
            role="tablist"
          >
            <li className="nav-item" role="presentation">
              <NavLink
                className={`nav-link rounded-5`}
                to="/turnos"
              >
                Turnos
              </NavLink>
            </li>
            <li className="nav-item" role="presentation">
              <NavLink
                className={`nav-link rounded-5 `}
                to="/turno-nuevo"
              >
                Nuevo Turno
              </NavLink>
            </li>
            <li className="nav-item" role="presentation">
              <NavLink
                className={`nav-link rounded-5 `}
                to="/turno-modificar"
              >
                Modificar Turno
              </NavLink>
            </li>
            <li className="nav-item" role="presentation">
              <NavLink
                className={`nav-link rounded-5 `}
                to="/populares"
              >
                Populares
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;
