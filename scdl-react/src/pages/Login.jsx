import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login } from "../services/AuthService";


function Login() {
const navigate = useNavigate();
const { login: authLogin } = useAuth();


const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [mensaje, setMensaje] = useState("");
const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
e.preventDefault();


try {
  setLoading(true);
  setMensaje("");

  const data = await login(username, password);

authLogin(data.token, data.usuario);

navigate("/dashboard");

} catch (error) {
  setMensaje(
    error.response?.data?.message ||
      "Error al iniciar sesión"
  );
} finally {
  setLoading(false);
}


};

return (
<div style={{ padding: "30px" }}> <h1>LOGIN NUEVO</h1>


  <form onSubmit={handleSubmit}>
    <div>
      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
    </div>

    <br />

    <div>
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>

    <br />

    <button type="submit" disabled={loading}>
      {loading ? "Ingresando..." : "Iniciar sesión"}
    </button>
  </form>

  {mensaje && (
    <p style={{ marginTop: "15px" }}>
      {mensaje}
    </p>
  )}
</div>


);
}

export default Login;
