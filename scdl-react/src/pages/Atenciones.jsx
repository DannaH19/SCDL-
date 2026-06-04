import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getAtenciones,
  createAtencion,
  updateAtencion,
} from "../services/atencionService";

function Atenciones() {

  const [atenciones, setAtenciones] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevaAtencion, setNuevaAtencion] =
    useState({
      ID_cita: "",
      diagnostico: "",
      tratamiento: "",
      formula_direc: "",
      observaciones: "",
      incapacidad: false,
    });

  useEffect(() => {
    cargarAtenciones();
  }, []);

  const cargarAtenciones =
    async () => {
      try {

        const data =
          await getAtenciones();

        setAtenciones(data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

  const guardarAtencion =
    async () => {

      try {

        const data = {
          ...nuevaAtencion,
          ID_cita: Number(
            nuevaAtencion.ID_cita
          ),
        };

        if (editando) {

          await updateAtencion(
            idEditar,
            data
          );

          alert(
            "Atención actualizada correctamente"
          );

        } else {

          await createAtencion(
            data
          );

          alert(
            "Atención creada correctamente"
          );

        }

        setNuevaAtencion({
          ID_cita: "",
          diagnostico: "",
          tratamiento: "",
          formula_direc: "",
          observaciones: "",
          incapacidad: false,
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(false);

        await cargarAtenciones();

      } catch (error) {

        console.error(error);

        console.log(
          "RESPUESTA BACKEND:",
          error.response?.data
        );

        alert(
          JSON.stringify(
            error.response?.data
          )
        );

      }
    };

  const editarAtencion =
    (atencion) => {

      setIdEditar(
        atencion.ID_atencion
      );

      setNuevaAtencion({
        ID_cita:
          atencion.ID_cita || "",

        diagnostico:
          atencion.diagnostico || "",

        tratamiento:
          atencion.tratamiento || "",

        formula_direc:
          atencion.formula_direc || "",

        observaciones:
          atencion.observaciones || "",

        incapacidad:
          atencion.incapacidad || false,
      });

      setEditando(true);

      setMostrarFormulario(true);
    };

  return (
    <MainLayout>
      <h1>Atenciones</h1>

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
        Nueva Atención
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
              ? "Editar Atención"
              : "Crear Atención"}
          </h3>

          <input
            type="number"
            placeholder="ID Cita"
            value={
              nuevaAtencion.ID_cita
            }
            onChange={(e) =>
              setNuevaAtencion({
                ...nuevaAtencion,
                ID_cita:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Diagnóstico"
            value={
              nuevaAtencion.diagnostico
            }
            onChange={(e) =>
              setNuevaAtencion({
                ...nuevaAtencion,
                diagnostico:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Tratamiento"
            value={
              nuevaAtencion.tratamiento
            }
            onChange={(e) =>
              setNuevaAtencion({
                ...nuevaAtencion,
                tratamiento:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Fórmula"
            value={
              nuevaAtencion.formula_direc
            }
            onChange={(e) =>
              setNuevaAtencion({
                ...nuevaAtencion,
                formula_direc:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Observaciones"
            value={
              nuevaAtencion.observaciones
            }
            onChange={(e) =>
              setNuevaAtencion({
                ...nuevaAtencion,
                observaciones:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <label>
            <input
              type="checkbox"
              checked={
                nuevaAtencion.incapacidad
              }
              onChange={(e) =>
                setNuevaAtencion({
                  ...nuevaAtencion,
                  incapacidad:
                    e.target.checked,
                })
              }
            />
            Incapacidad
          </label>

          <br /><br />

          <button
            onClick={
              guardarAtencion
            }
          >
            {editando
              ? "Actualizar Atención"
              : "Guardar Atención"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando atenciones...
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
              <th>Fecha</th>
              <th>Diagnóstico</th>
              <th>Tratamiento</th>
              <th>Incapacidad</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {atenciones.map(
              (
                a,
                index
              ) => (
                <tr
                  key={
                    a.ID_atencion ??
                    index
                  }
                >
                  <td>
                    {a.fecha_aten ||
                      "-"}
                  </td>

                  <td>
                    {a.diagnostico ||
                      "-"}
                  </td>

                  <td>
                    {a.tratamiento ||
                      "-"}
                  </td>

                  <td>
                    {a.incapacidad
                      ? "Sí"
                      : "No"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editarAtencion(
                          a
                        )
                      }
                    >
                      Editar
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

export default Atenciones;