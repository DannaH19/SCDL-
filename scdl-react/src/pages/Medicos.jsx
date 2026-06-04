import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getMedicos,
  createMedico,
  updateMedico,
  deleteMedico,
} from "../services/medicoService";

function Medicos() {
  const [medicos, setMedicos] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevoMedico, setNuevoMedico] =
    useState({
      num_doc_m: "",
      nom_m: "",
      ape_m: "",
      num_lic: "",
      telefono_m: "",
      correo_m: "",
    });

  useEffect(() => {
    cargarMedicos();
  }, []);

  const cargarMedicos = async () => {
    try {
      const data =
        await getMedicos();

      console.log(data);

      setMedicos(data);
    } catch (error) {
      console.error(
        "Error cargando médicos:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const guardarMedico =
    async () => {
      try {

        if (editando) {

          await updateMedico(
            idEditar,
            nuevoMedico
          );

          alert(
            "Médico actualizado correctamente"
          );

        } else {

          await createMedico(
            nuevoMedico
          );

          alert(
            "Médico creado correctamente"
          );

        }

        setNuevoMedico({
          num_doc_m: "",
          nom_m: "",
          ape_m: "",
          num_lic: "",
          telefono_m: "",
          correo_m: "",
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(
          false
        );

        await cargarMedicos();

      } catch (error) {

        console.error(error);

        alert(
          "Error guardando médico"
        );

      }
    };

  const editarMedico = (
    medico
  ) => {

    const id =
      medico.ID_medico ??
      medico.id_medico ??
      medico.id;

    console.log(
      "ID DETECTADO:",
      id
    );

    setIdEditar(id);

    setNuevoMedico({
      num_doc_m:
        medico.num_doc_m || "",

      nom_m:
        medico.nom_m || "",

      ape_m:
        medico.ape_m || "",

      num_lic:
        medico.num_lic || "",

      telefono_m:
        medico.telefono_m || "",

      correo_m:
        medico.correo_m || "",
    });

    setEditando(true);

    setMostrarFormulario(true);
  };

  const eliminarMedico =
    async (id) => {

      if (
        !window.confirm(
          "¿Eliminar médico?"
        )
      )
        return;

      try {

        await deleteMedico(id);

        alert(
          "Médico eliminado correctamente"
        );

        await cargarMedicos();

      } catch (error) {

        console.error(error);

        alert(
          "Error eliminando médico"
        );

      }
    };

  return (
    <MainLayout>
      <h1>Médicos</h1>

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
        Nuevo Médico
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
              ? "Editar Médico"
              : "Crear Médico"}
          </h3>

          <input
            placeholder="Documento"
            value={
              nuevoMedico.num_doc_m
            }
            onChange={(e) =>
              setNuevoMedico({
                ...nuevoMedico,
                num_doc_m:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Nombre"
            value={
              nuevoMedico.nom_m
            }
            onChange={(e) =>
              setNuevoMedico({
                ...nuevoMedico,
                nom_m:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Apellido"
            value={
              nuevoMedico.ape_m
            }
            onChange={(e) =>
              setNuevoMedico({
                ...nuevoMedico,
                ape_m:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Licencia"
            value={
              nuevoMedico.num_lic
            }
            onChange={(e) =>
              setNuevoMedico({
                ...nuevoMedico,
                num_lic:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Teléfono"
            value={
              nuevoMedico.telefono_m
            }
            onChange={(e) =>
              setNuevoMedico({
                ...nuevoMedico,
                telefono_m:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Correo"
            value={
              nuevoMedico.correo_m
            }
            onChange={(e) =>
              setNuevoMedico({
                ...nuevoMedico,
                correo_m:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <button
            onClick={
              guardarMedico
            }
          >
            {editando
              ? "Actualizar Médico"
              : "Guardar Médico"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando médicos...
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
              <th>Documento</th>
              <th>Nombres</th>
              <th>Apellidos</th>
              <th>Licencia</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {medicos.map(
              (
                m,
                index
              ) => (
                <tr
                  key={
                    m.ID_medico ??
                    index
                  }
                >
                  <td>
                    {m.num_doc_m}
                  </td>

                  <td>
                    {m.nom_m}
                  </td>

                  <td>
                    {m.ape_m}
                  </td>

                  <td>
                    {m.num_lic ||
                      "-"}
                  </td>

                  <td>
                    {m.telefono_m ||
                      "-"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editarMedico(
                          m
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        eliminarMedico(
                          m.ID_medico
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

export default Medicos;