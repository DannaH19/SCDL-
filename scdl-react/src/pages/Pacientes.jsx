import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getPacientes,
  createPaciente,
  updatePaciente,
  deletePaciente,
} from "../services/pacienteService";

function Pacientes() {
  const [pacientes, setPacientes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [editando, setEditando] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevoPaciente, setNuevoPaciente] =
    useState({
      num_doc_p: "",
      nom_p: "",
      ape_p: "",
      fecha_nac_p: "",
      telefono_p: "",
      correo_p: "",
    });

  useEffect(() => {
    cargarPacientes();
  }, []);

  const cargarPacientes = async () => {
    try {
      const data =
        await getPacientes();

      console.log(data);

      setPacientes(data);
    } catch (error) {
      console.error(
        "Error cargando pacientes:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const guardarPaciente =
    async () => {
      try {

        if (editando) {

          await updatePaciente(
            idEditar,
            nuevoPaciente
          );

          alert(
            "Paciente actualizado correctamente"
          );

        } else {

          await createPaciente(
            nuevoPaciente
          );

          alert(
            "Paciente creado correctamente"
          );

        }

        setNuevoPaciente({
          num_doc_p: "",
          nom_p: "",
          ape_p: "",
          fecha_nac_p: "",
          telefono_p: "",
          correo_p: "",
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(
          false
        );

        await cargarPacientes();

      } catch (error) {

  console.error(error);

  console.log(
    error.response?.data
  );

  alert(
    JSON.stringify(
      error.response?.data
    )
  );
}
    };

  const editarPaciente = (
    paciente
  ) => {

    const id =
      paciente.ID_Paciente;

    console.log(
      "ID DETECTADO:",
      id
    );

    setIdEditar(id);

    setNuevoPaciente({
      num_doc_p:
        paciente.num_doc_p || "",

      nom_p:
        paciente.nom_p || "",

      ape_p:
        paciente.ape_p || "",

      fecha_nac_p:
        paciente.fecha_nac_p || "",

      telefono_p:
        paciente.telefono_p || "",

      correo_p:
        paciente.correo_p || "",
    });

    setEditando(true);

    setMostrarFormulario(
      true
    );
  };

  const eliminarPaciente =
    async (id) => {

      if (
        !window.confirm(
          "¿Eliminar paciente?"
        )
      )
        return;

      try {

        await deletePaciente(id);

        alert(
          "Paciente eliminado correctamente"
        );

        await cargarPacientes();

      } catch (error) {

        console.error(error);

        alert(
          "Error eliminando paciente"
        );

      }
    };

  return (
    <MainLayout>
      <h1>Pacientes</h1>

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
        Nuevo Paciente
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
              ? "Editar Paciente"
              : "Crear Paciente"}
          </h3>

          <input
            placeholder="Documento"
            value={
              nuevoPaciente.num_doc_p
            }
            onChange={(e) =>
              setNuevoPaciente({
                ...nuevoPaciente,
                num_doc_p:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Nombre"
            value={
              nuevoPaciente.nom_p
            }
            onChange={(e) =>
              setNuevoPaciente({
                ...nuevoPaciente,
                nom_p:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Apellido"
            value={
              nuevoPaciente.ape_p
            }
            onChange={(e) =>
              setNuevoPaciente({
                ...nuevoPaciente,
                ape_p:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Fecha nacimiento"
            value={
              nuevoPaciente.fecha_nac_p
            }
            onChange={(e) =>
              setNuevoPaciente({
                ...nuevoPaciente,
                fecha_nac_p:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Teléfono"
            value={
              nuevoPaciente.telefono_p
            }
            onChange={(e) =>
              setNuevoPaciente({
                ...nuevoPaciente,
                telefono_p:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <input
            placeholder="Correo"
            value={
              nuevoPaciente.correo_p
            }
            onChange={(e) =>
              setNuevoPaciente({
                ...nuevoPaciente,
                correo_p:
                  e.target.value,
              })
            }
          />

          <br /><br />

          <button
            onClick={
              guardarPaciente
            }
          >
            {editando
              ? "Actualizar Paciente"
              : "Guardar Paciente"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando pacientes...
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
              <th>Fecha Nacimiento</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {pacientes.map(
              (p, index) => (
                <tr
                  key={
                    p.ID_Paciente ??
                    index
                  }
                >
                  <td>{p.num_doc_p}</td>
                  <td>{p.nom_p}</td>
                  <td>{p.ape_p}</td>
                  <td>{p.fecha_nac_p || "-"}</td>
                  <td>{p.telefono_p || "-"}</td>

                  <td>
                    <button
                      onClick={() =>
                        editarPaciente(
                          p
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        eliminarPaciente(
                          p.ID_Paciente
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

export default Pacientes;