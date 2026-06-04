
import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getRemisiones,
  createRemision,
  updateRemision,
} from "../services/remisionService";

function Remisiones() {

  const [remisiones, setRemisiones] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevaRemision, setNuevaRemision] =
    useState({
      id_atencion: "",
      id_especialidad_destino: "",
      motivo_remision: "",
      prioridad: "Normal",
      fecha_remision: "",
      vigencia_dias: 30,
    });

  useEffect(() => {
    cargarRemisiones();
  }, []);

  const cargarRemisiones =
    async () => {

      try {

        const data =
          await getRemisiones();

        setRemisiones(data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

  const guardarRemision =
    async () => {

      try {

        const data = {

          ...nuevaRemision,

          id_atencion:
            Number(
              nuevaRemision.id_atencion
            ),

          id_especialidad_destino:
            Number(
              nuevaRemision.id_especialidad_destino
            ),

          vigencia_dias:
            Number(
              nuevaRemision.vigencia_dias
            ),
        };

        console.log(
          "EDITANDO:",
          editando
        );

        console.log(
          "ID EDITAR:",
          idEditar
        );

        console.log(
          "DATA:",
          data
        );

        if (editando) {

          await updateRemision(
            idEditar,
            data
          );

          alert(
            "Remisión actualizada correctamente"
          );

        } else {

          await createRemision(
            data
          );

          alert(
            "Remisión creada correctamente"
          );

        }

        setNuevaRemision({
          id_atencion: "",
          id_especialidad_destino: "",
          motivo_remision: "",
          prioridad: "Normal",
          fecha_remision: "",
          vigencia_dias: 30,
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(false);

        await cargarRemisiones();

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

  const editarRemision =
    (remision) => {

      console.log(
        "REMISION:",
        remision
      );

      console.log(
        "ID DETECTADO:",
        remision.id_remision
      );

      setIdEditar(
        remision.id_remision
      );

      setNuevaRemision({

        id_atencion:
          remision.id_atencion ?? "",

        id_especialidad_destino:
          remision.id_especialidad_destino ?? "",

        motivo_remision:
          remision.motivo_remision ?? "",

        prioridad:
          remision.prioridad ?? "Normal",

        fecha_remision:
          remision.fecha_remision ?? "",

        vigencia_dias:
          remision.vigencia_dias ?? 30,
      });

      setEditando(true);

      setMostrarFormulario(
        true
      );
    };

  return (
    <MainLayout>

      <h1>
        Remisiones
      </h1>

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
        Nueva Remisión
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
              ? "Editar Remisión"
              : "Crear Remisión"}
          </h3>

          <input
            type="number"
            placeholder="ID Atención"
            value={
              nuevaRemision.id_atencion
            }
            onChange={(e) =>
              setNuevaRemision({
                ...nuevaRemision,
                id_atencion:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            type="number"
            placeholder="ID Especialidad"
            value={
              nuevaRemision.id_especialidad_destino
            }
            onChange={(e) =>
              setNuevaRemision({
                ...nuevaRemision,
                id_especialidad_destino:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Motivo"
            value={
              nuevaRemision.motivo_remision
            }
            onChange={(e) =>
              setNuevaRemision({
                ...nuevaRemision,
                motivo_remision:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <select
            value={
              nuevaRemision.prioridad
            }
            onChange={(e) =>
              setNuevaRemision({
                ...nuevaRemision,
                prioridad:
                  e.target.value,
              })
            }
          >
            <option value="Normal">
              Normal
            </option>

            <option value="Urgente">
              Urgente
            </option>

            <option value="Prioritaria">
              Prioritaria
            </option>
          </select>

          <br /><br />

          <input
            placeholder="YYYY-MM-DD"
            value={
              nuevaRemision.fecha_remision
            }
            onChange={(e) =>
              setNuevaRemision({
                ...nuevaRemision,
                fecha_remision:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            type="number"
            placeholder="Vigencia"
            value={
              nuevaRemision.vigencia_dias
            }
            onChange={(e) =>
              setNuevaRemision({
                ...nuevaRemision,
                vigencia_dias:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <button
            onClick={
              guardarRemision
            }
          >
            {editando
              ? "Actualizar Remisión"
              : "Guardar Remisión"}
          </button>

        </div>
      )}

      {loading ? (
        <p>
          Cargando remisiones...
        </p>
      ) : (

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >

          <thead>
            <tr>
              <th>Prioridad</th>
              <th>Fecha</th>
              <th>Vigencia</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>

            {remisiones.map(
              (
                r,
                index
              ) => (

                <tr
                  key={
                    r.id_remision ??
                    index
                  }
                >

                  <td>
                    {r.prioridad}
                  </td>

                  <td>
                    {r.fecha_remision}
                  </td>

                  <td>
                    {r.vigencia_dias}
                  </td>

                  <td>
                    {r.estado}
                  </td>

                  <td>

                    <button
                      onClick={() =>
                        editarRemision(
                          r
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

export default Remisiones;

