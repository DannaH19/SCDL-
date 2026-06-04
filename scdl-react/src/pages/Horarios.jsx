import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getHorarios,
  createHorario,
  updateHorario,
  deleteHorario,
} from "../services/horarioService";

function Horarios() {
  const [horarios, setHorarios] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevoHorario, setNuevoHorario] =
    useState({
      dia_semana: "Lunes",
      hora_inicio: "",
      hora_fin: "",
      fecha_i_vigen: "",
      fecha_f_vigen: "",
      ID_medico: "",
      ID_consultorio: "",
    });

  useEffect(() => {
    cargarHorarios();
  }, []);

  const cargarHorarios =
    async () => {
      try {
        const data =
          await getHorarios();

        setHorarios(data);
      } catch (error) {
        console.error(
          "Error cargando horarios:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

  const guardarHorario =
    async () => {
      try {

        const data = {
          ...nuevoHorario,
          ID_medico: Number(
            nuevoHorario.ID_medico
          ),
          ID_consultorio: Number(
            nuevoHorario.ID_consultorio
          ),
        };

        if (editando) {

          await updateHorario(
            idEditar,
            data
          );

          alert(
            "Horario actualizado correctamente"
          );

        } else {

          await createHorario(
            data
          );

          alert(
            "Horario creado correctamente"
          );

        }

        setNuevoHorario({
          dia_semana: "Lunes",
          hora_inicio: "",
          hora_fin: "",
          fecha_i_vigen: "",
          fecha_f_vigen: "",
          ID_medico: "",
          ID_consultorio: "",
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(
          false
        );

        await cargarHorarios();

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

  const editarHorario =
    (horario) => {

      const id =
        horario.ID_horario;

      console.log(
        "ID DETECTADO:",
        id
      );

      setIdEditar(id);

      setNuevoHorario({
        dia_semana:
          horario.dia_semana ||
          "Lunes",

        hora_inicio:
          horario.hora_inicio ||
          "",

        hora_fin:
          horario.hora_fin ||
          "",

        fecha_i_vigen:
          horario.fecha_i_vigen ||
          "",

        fecha_f_vigen:
          horario.fecha_f_vigen ||
          "",

        ID_medico:
          horario.ID_medico ||
          "",

        ID_consultorio:
          horario.ID_consultorio ||
          "",
      });

      setEditando(true);

      setMostrarFormulario(
        true
      );
    };

  const eliminarHorario =
    async (id) => {

      if (
        !window.confirm(
          "¿Eliminar horario?"
        )
      )
        return;

      try {

        await deleteHorario(id);

        alert(
          "Horario eliminado correctamente"
        );

        await cargarHorarios();

      } catch (error) {

        console.error(error);

        alert(
          "Error eliminando horario"
        );

      }
    };

  return (
    <MainLayout>
      <h1>Horarios</h1>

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
        Nuevo Horario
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
              ? "Editar Horario"
              : "Crear Horario"}
          </h3>

          <select
            value={
              nuevoHorario.dia_semana
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                dia_semana:
                  e.target.value,
              })
            }
          >
            <option>
              Lunes
            </option>
            <option>
              Martes
            </option>
            <option>
              Miércoles
            </option>
            <option>
              Jueves
            </option>
            <option>
              Viernes
            </option>
            <option>
              Sábado
            </option>
          </select>

          <br /><br />

          <input
            placeholder="Hora inicio (08:00)"
            value={
              nuevoHorario.hora_inicio
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                hora_inicio:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Hora fin (12:00)"
            value={
              nuevoHorario.hora_fin
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                hora_fin:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Inicio vigencia DD/MM/AAAA"
            value={
              nuevoHorario.fecha_i_vigen
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                fecha_i_vigen:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Fin vigencia DD/MM/AAAA"
            value={
              nuevoHorario.fecha_f_vigen
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                fecha_f_vigen:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            type="number"
            placeholder="ID Médico"
            value={
              nuevoHorario.ID_medico
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                ID_medico:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            type="number"
            placeholder="ID Consultorio"
            value={
              nuevoHorario.ID_consultorio
            }
            onChange={(e) =>
              setNuevoHorario({
                ...nuevoHorario,
                ID_consultorio:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <button
            onClick={
              guardarHorario
            }
          >
            {editando
              ? "Actualizar Horario"
              : "Guardar Horario"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando horarios...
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
              <th>Día</th>
              <th>Hora Inicio</th>
              <th>Hora Fin</th>
              <th>Inicio Vigencia</th>
              <th>Fin Vigencia</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {horarios.map(
              (h, index) => (
                <tr
                  key={
                    h.ID_horario ??
                    index
                  }
                >
                  <td>
                    {h.dia_semana}
                  </td>

                  <td>
                    {h.hora_inicio}
                  </td>

                  <td>
                    {h.hora_fin}
                  </td>

                  <td>
                    {h.fecha_i_vigen ||
                      "-"}
                  </td>

                  <td>
                    {h.fecha_f_vigen ||
                      "-"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editarHorario(
                          h
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        eliminarHorario(
                          h.ID_horario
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

export default Horarios;