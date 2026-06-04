import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import { roles } from "../utils/roles";

import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario,
} from "../services/usuarioService";

function Usuarios() {
  const { usuario } = useAuth();

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [modoEdicion, setModoEdicion] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevoUsuario, setNuevoUsuario] =
    useState({
      username: "",
      contraseña: "",
      Nom_comp: "",
      correo_u: "",
      telefono_u: "",
      ID_rol: 3,
    });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const data = await getUsuarios();

      setUsuarios(data);
    } catch (error) {
      console.error(
        "Error cargando usuarios:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const desactivarUsuario = async (id) => {
    const confirmar = window.confirm(
      "¿Deseas desactivar este usuario?"
    );

    if (!confirmar) return;

    try {
      await deleteUsuario(id);

      await cargarUsuarios();

      alert("Usuario desactivado");
    } catch (error) {
      console.error(error);

      alert(
        "Error al desactivar usuario"
      );
    }
  };

  const editarUsuario = (usuario) => {
    setModoEdicion(true);

    setIdEditar(usuario.Id_Usuario);

    setNuevoUsuario({
      username: usuario.username || "",
      contraseña: "",
      Nom_comp: usuario.Nom_comp || "",
      correo_u: usuario.correo_u || "",
      telefono_u: usuario.telefono_u || "",
      ID_rol: usuario.ID_rol || 3,
    });

    setMostrarFormulario(true);
  };

  const guardarUsuario = async () => {
    try {
      if (modoEdicion) {
        await updateUsuario(
          idEditar,
          {
            username:
              nuevoUsuario.username,
            Nom_comp:
              nuevoUsuario.Nom_comp,
            correo_u:
              nuevoUsuario.correo_u,
            telefono_u:
              nuevoUsuario.telefono_u,
            ID_rol:
              nuevoUsuario.ID_rol,
          }
        );

        alert(
          "Usuario actualizado correctamente"
        );
      } else {
        await createUsuario(
          nuevoUsuario
        );

        alert(
          "Usuario creado correctamente"
        );
      }

      setNuevoUsuario({
        username: "",
        contraseña: "",
        Nom_comp: "",
        correo_u: "",
        telefono_u: "",
        ID_rol: 3,
      });

      setModoEdicion(false);

      setIdEditar(null);

      setMostrarFormulario(false);

      await cargarUsuarios();
    } catch (error) {
      console.error(error);

      alert(
        "Error guardando usuario"
      );
    }
  };

  if (usuario?.rol !== 1) {
    return (
      <MainLayout>
        <h1>Acceso denegado</h1>

        <p>
          Solo el Super Administrador
          puede acceder a este módulo.
        </p>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <h1>
        Gestión de Usuarios
      </h1>

      <button
        onClick={() => {
          setMostrarFormulario(
            !mostrarFormulario
          );

          if (mostrarFormulario) {
            setModoEdicion(false);

            setIdEditar(null);

            setNuevoUsuario({
              username: "",
              contraseña: "",
              Nom_comp: "",
              correo_u: "",
              telefono_u: "",
              ID_rol: 3,
            });
          }
        }}
        style={{
          marginBottom: "15px",
        }}
      >
        Nuevo Usuario
      </button>

      {mostrarFormulario && (
        <div
          style={{
            marginTop: "20px",
            marginBottom: "20px",
            padding: "20px",
            border:
              "1px solid #444",
          }}
        >
          <h3>
            {modoEdicion
              ? "Editar Usuario"
              : "Crear Usuario"}
          </h3>

          <input
            placeholder="Usuario"
            value={
              nuevoUsuario.username
            }
            onChange={(e) =>
              setNuevoUsuario({
                ...nuevoUsuario,
                username:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          {!modoEdicion && (
            <>
              <input
                type="password"
                placeholder="Contraseña"
                value={
                  nuevoUsuario.contraseña
                }
                onChange={(e) =>
                  setNuevoUsuario({
                    ...nuevoUsuario,
                    contraseña:
                      e.target.value,
                  })
                }
              />

              <br />
              <br />
            </>
          )}

          <input
            placeholder="Nombre Completo"
            value={
              nuevoUsuario.Nom_comp
            }
            onChange={(e) =>
              setNuevoUsuario({
                ...nuevoUsuario,
                Nom_comp:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Correo"
            value={
              nuevoUsuario.correo_u
            }
            onChange={(e) =>
              setNuevoUsuario({
                ...nuevoUsuario,
                correo_u:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Teléfono"
            value={
              nuevoUsuario.telefono_u
            }
            onChange={(e) =>
              setNuevoUsuario({
                ...nuevoUsuario,
                telefono_u:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <select
            value={
              nuevoUsuario.ID_rol
            }
            onChange={(e) =>
              setNuevoUsuario({
                ...nuevoUsuario,
                ID_rol: Number(
                  e.target.value
                ),
              })
            }
          >
            <option value={1}>
              Super Administrador
            </option>

            <option value={2}>
              Administrador
            </option>

            <option value={3}>
              Usuario
            </option>

            <option value={4}>
              Consultor
            </option>
          </select>

          <br />
          <br />

          <button
            type="button"
            onClick={
              guardarUsuario
            }
          >
            {modoEdicion
              ? "Actualizar Usuario"
              : "Guardar Usuario"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando usuarios...
        </p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr
                key={
                  u.Id_Usuario
                }
              >
                <td>
                  {u.Id_Usuario}
                </td>

                <td>
                  {u.Nom_comp}
                </td>

                <td>
                  {u.username}
                </td>

                <td>
                  {u.correo_u ||
                    "-"}
                </td>

                <td>
                  {u.telefono_u ||
                    "-"}
                </td>

                <td>
                  {roles[
                    u.ID_rol
                  ] ||
                    "Sin rol"}
                </td>

                <td>
                  {u.estado_u
                    ? "Activo"
                    : "Inactivo"}
                </td>

                <td>
                  <button
                    onClick={() =>
                      editarUsuario(
                        u
                      )
                    }
                  >
                    Editar
                  </button>

                  <button
                    style={{
                      marginLeft:
                        "10px",
                    }}
                    onClick={() =>
                      desactivarUsuario(
                        u.Id_Usuario
                      )
                    }
                  >
                    Desactivar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </MainLayout>
  );
}

export default Usuarios;