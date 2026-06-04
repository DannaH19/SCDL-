import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../layouts/MainLayout";

function Dashboard() {
  const navigate = useNavigate();

  const { usuario, logout } = useAuth();

  const cerrarSesion = () => {
    logout();
    navigate("/login");
  };

  return (
    <MainLayout>
      <h1>Dashboard</h1>

      <h2>Bienvenido, {usuario?.nombre}</h2>

      <p>
        <strong>Usuario:</strong> {usuario?.username}
      </p>

      <p>
        <strong>Rol:</strong> {usuario?.rol}
      </p>

      <button onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </MainLayout>
  );
}

export default Dashboard;