import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Perfil from "../pages/Perfil";
import Usuarios from "../pages/Usuarios";
import Pacientes from "../pages/Pacientes";
import Medicos from "../pages/Medicos";
import Eps from "../pages/Eps";
import Sedes from "../pages/Sedes";
import Consultorios from "../pages/Consultorios";
import Horarios from "../pages/Horarios";
import Citas from "../pages/Citas";
import Remisiones from "../pages/Remisiones";
import Atenciones from "../pages/Atenciones";

import { useAuth } from "../context/AuthContext";

function AppRoutes() {
  const { token } = useAuth();

  return (
    <Routes>
  <Route
    path="/login"
    element={
      token ? <Navigate to="/dashboard" replace /> : <Login />
    }
  />

  <Route
    path="/dashboard"
    element={
      token ? <Dashboard /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/perfil"
    element={
      token ? <Perfil /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/usuarios"
    element={
      token ? <Usuarios /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/pacientes"
    element={
      token ? <Pacientes /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/medicos"
    element={
      token ? <Medicos /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/eps"
    element={
      token ? <Eps /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/sedes"
    element={
      token ? <Sedes /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/consultorios"
    element={
      token ? <Consultorios /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/horarios"
    element={
      token ? <Horarios /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/citas"
    element={
      token ? <Citas /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/remisiones"
    element={
      token ? <Remisiones /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/atenciones"
    element={
      token ? <Atenciones /> : <Navigate to="/login" replace />
    }
  />

  <Route
    path="*"
    element={
      <Navigate
        to={token ? "/dashboard" : "/login"}
        replace
      />
    }
  />
</Routes>
  );
}

export default AppRoutes;