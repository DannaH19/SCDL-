import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";

function Perfil() {
  const { usuario } = useAuth();

  const nombreRol = {
    1: "Super Administrador",
    2: "Administrador",
    3: "Usuario",
  };

  return (
    <MainLayout>
      <h1>Mi Perfil</h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          maxWidth: "600px",
        }}
      >
        <p>
          <strong>Nombre:</strong>{" "}
          {usuario?.nombre || "No disponible"}
        </p>

        <p>
          <strong>Usuario:</strong>{" "}
          {usuario?.username || "No disponible"}
        </p>

        <p>
          <strong>Rol:</strong>{" "}
          {nombreRol[usuario?.rol] || usuario?.rol}
        </p>

        <p>
          <strong>Estado:</strong> Activo
        </p>
      </div>
    </MainLayout>
  );
}

export default Perfil;