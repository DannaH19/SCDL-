import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>SCDL</h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/perfil">Perfil</Link>
        <Link to="/usuarios">Usuarios</Link>
        <Link to="/pacientes">Pacientes</Link>
        <Link to="/medicos">Médicos</Link>
        <Link to="/eps">EPS</Link>
        <Link to="/sedes">Sedes</Link>
        <Link to="/consultorios">Consultorios</Link>
        <Link to="/horarios">Horarios</Link>
        <Link to="/citas">Citas</Link>
        <Link to="/remisiones">Remisiones</Link>
        <Link to="/atenciones">Atenciones</Link>
      </nav>
    </div>
  );
}

export default Sidebar;