import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getSedes,
  createSede,
  updateSede,
  deleteSede,
} from "../services/sedeService";

function Sedes() {
  const [sedes, setSedes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [
    mostrarFormulario,
    setMostrarFormulario,
  ] = useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevaSede, setNuevaSede] =
    useState({
      Nom_sede: "",
      Direc_s: "",
      Telefono_s: "",
      Correo_s: "",
    });

  useEffect(() => {
    cargarSedes();
  }, []);

  const cargarSedes = async () => {
    try {
      const data =
        await getSedes();

      console.log(data);

      setSedes(data);
    } catch (error) {
      console.error(
        "Error cargando sedes:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const guardarSede =
    async () => {
      try {
        if (editando) {
          await updateSede(
            idEditar,
            nuevaSede
          );

          alert(
            "Sede actualizada correctamente"
          );
        } else {
          await createSede(
            nuevaSede
          );

          alert(
            "Sede creada correctamente"
          );
        }

        setNuevaSede({
          Nom_sede: "",
          Direc_s: "",
          Telefono_s: "",
          Correo_s: "",
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(
          false
        );

        await cargarSedes();
      } catch (error) {
  console.error(error);

  console.log(
    "ERROR BACKEND:",
    error.response?.data
  );

  alert(
    JSON.stringify(
      error.response?.data
    )
  );
}
    };

  const editarSede = (
    sede
  ) => {
    const id =
      sede.ID_sede ??
      sede.Id_Sede ??
      sede.id_sede ??
      sede.id;

    console.log(
      "ID DETECTADO:",
      id
    );

    setIdEditar(id);

    setNuevaSede({
      Nom_sede:
        sede.Nom_sede || "",

      Direc_s:
        sede.Direc_s || "",

      Telefono_s:
        sede.Telefono_s || "",

      Correo_s:
        sede.Correo_s || "",
    });

    setEditando(true);

    setMostrarFormulario(
      true
    );
  };

  const eliminarSede =
    async (id) => {
      if (
        !window.confirm(
          "¿Eliminar sede?"
        )
      )
        return;

      try {
        await deleteSede(id);

        alert(
          "Sede eliminada correctamente"
        );

        await cargarSedes();
      } catch (error) {
        console.error(error);

        alert(
          "Error eliminando sede"
        );
      }
    };

  return (
    <MainLayout>
      <h1>Sedes</h1>

      <button
        onClick={() =>
          setMostrarFormulario(
            !mostrarFormulario
          )
        }
        style={{
          marginBottom: "15px",
        }}
      >
        Nueva Sede
      </button>

      {mostrarFormulario && (
        <div
          style={{
            marginTop: "20px",
            marginBottom:
              "20px",
            padding: "20px",
            border:
              "1px solid #444",
          }}
        >
          <h3>
            {editando
              ? "Editar Sede"
              : "Crear Sede"}
          </h3>

          <input
            placeholder="Nombre"
            value={
              nuevaSede.Nom_sede
            }
            onChange={(e) =>
              setNuevaSede({
                ...nuevaSede,
                Nom_sede:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Dirección"
            value={
              nuevaSede.Direc_s
            }
            onChange={(e) =>
              setNuevaSede({
                ...nuevaSede,
                Direc_s:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Teléfono"
            value={
              nuevaSede.Telefono_s
            }
            onChange={(e) =>
              setNuevaSede({
                ...nuevaSede,
                Telefono_s:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Correo"
            value={
              nuevaSede.Correo_s
            }
            onChange={(e) =>
              setNuevaSede({
                ...nuevaSede,
                Correo_s:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <button
            onClick={
              guardarSede
            }
          >
            {editando
              ? "Actualizar Sede"
              : "Guardar Sede"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando sedes...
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
              <th>Nombre</th>
              <th>Dirección</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {sedes.map(
              (
                s,
                index
              ) => (
                <tr
                  key={
                    s.ID_sede ??
                    index
                  }
                >
                  <td>
                    {
                      s.Nom_sede
                    }
                  </td>

                  <td>
                    {s.Direc_s ||
                      "-"}
                  </td>

                  <td>
                    {s.Telefono_s ||
                      "-"}
                  </td>

                  <td>
                    {s.Correo_s ||
                      "-"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editarSede(
                          s
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        eliminarSede(
                          s.ID_sede
                        )
                      }
                      style={{
                        marginLeft:
                          "10px",
                      }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </MainLayout>
  );
}

export default Sedes;