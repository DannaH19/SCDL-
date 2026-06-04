import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getCitas,
  createCita,
  updateCita,
  cancelarCita,
} from "../services/citaService";

function Citas() {
  const [citas, setCitas] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevaCita, setNuevaCita] =
    useState({
      fecha_c: "",
      hora_c: "",
      estado_c: "Agendada",
      Motivo_consulta: "",
      observaciones: "",
      ID_medico: "",
      ID_paciente: "",
      ID_horario: "",
    });

  useEffect(() => {
    cargarCitas();
  }, []);

  const cargarCitas =
    async () => {
      try {
        const data =
          await getCitas();

        setCitas(data);
      } catch (error) {
        console.error(
          "Error cargando citas:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

  const guardarCita =
    async () => {
      try {

        const data = {
          ...nuevaCita,

          ID_medico: Number(
            nuevaCita.ID_medico
          ),

          ID_paciente: Number(
            nuevaCita.ID_paciente
          ),

          ID_horario: Number(
            nuevaCita.ID_horario
          ),
        };

        if (editando) {

          await updateCita(
            idEditar,
            data
          );

          alert(
            "Cita actualizada correctamente"
          );

        } else {

          await createCita(
            data
          );

          alert(
            "Cita creada correctamente"
          );

        }

        setNuevaCita({
          fecha_c: "",
          hora_c: "",
          estado_c: "Agendada",
          Motivo_consulta: "",
          observaciones: "",
          ID_medico: "",
          ID_paciente: "",
          ID_horario: "",
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(
          false
        );

        await cargarCitas();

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

  const editarCita =
    (cita) => {

      setIdEditar(
        cita.ID_cita
      );

      setNuevaCita({
        fecha_c:
          cita.fecha_c || "",

        hora_c:
          cita.hora_c || "",

        estado_c:
          cita.estado_c ||
          "Agendada",

        Motivo_consulta:
          cita.Motivo_consulta ||
          "",

        observaciones:
          cita.observaciones ||
          "",

        ID_medico:
          cita.ID_medico ||
          "",

        ID_paciente:
          cita.ID_paciente ||
          "",

        ID_horario:
          cita.ID_horario ||
          "",
      });

      setEditando(true);

      setMostrarFormulario(
        true
      );
    };

  const cancelar =
    async (id) => {

      if (
        !window.confirm(
          "¿Cancelar cita?"
        )
      )
        return;

      try {

        await cancelarCita(id);

        alert(
          "Cita cancelada correctamente"
        );

        await cargarCitas();

      } catch (error) {

        console.error(error);

        alert(
          "Error cancelando cita"
        );

      }
    };

  return (
    <MainLayout>
      <h1>Citas</h1>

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
        Nueva Cita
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
              ? "Editar Cita"
              : "Crear Cita"}
          </h3>

          <input
            placeholder="Fecha"
            value={
              nuevaCita.fecha_c
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                fecha_c:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Hora"
            value={
              nuevaCita.hora_c
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                hora_c:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <select
            value={
              nuevaCita.estado_c
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                estado_c:
                  e.target.value,
              })
            }
          >
            <option value="Agendada">
              Agendada
            </option>

            <option value="Confirmada">
              Confirmada
            </option>

            <option value="Cancelada">
              Cancelada
            </option>

            <option value="Atendida">
              Atendida
            </option>

            <option value="Inasistencia">
              Inasistencia
            </option>
          </select>

          <br />
          <br />

          <input
            placeholder="Motivo"
            value={
              nuevaCita.Motivo_consulta
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                Motivo_consulta:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Observaciones"
            value={
              nuevaCita.observaciones
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                observaciones:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="ID Médico"
            value={
              nuevaCita.ID_medico
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                ID_medico:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="ID Paciente"
            value={
              nuevaCita.ID_paciente
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                ID_paciente:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="ID Horario"
            value={
              nuevaCita.ID_horario
            }
            onChange={(e) =>
              setNuevaCita({
                ...nuevaCita,
                ID_horario:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <button
            onClick={
              guardarCita
            }
          >
            {editando
              ? "Actualizar Cita"
              : "Guardar Cita"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando citas...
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
              <th>Hora</th>
              <th>Estado</th>
              <th>Motivo</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {citas.map(
              (
                c,
                index
              ) => (
                <tr
                  key={
                    c.ID_cita ??
                    index
                  }
                >
                  <td>{c.fecha_c}</td>

                  <td>{c.hora_c}</td>

                  <td>{c.estado_c}</td>

                  <td>
                    {c.Motivo_consulta ||
                      "-"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editarCita(
                          c
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        cancelar(
                          c.ID_cita
                        )
                      }
                      style={{
                        marginLeft:
                          "10px",
                      }}
                    >
                      Cancelar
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

export default Citas;