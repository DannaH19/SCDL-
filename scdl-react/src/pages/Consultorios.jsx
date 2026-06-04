import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getConsultorios,
  createConsultorio,
  updateConsultorio,
  deleteConsultorio,
} from "../services/consultorioService";

function Consultorios() {
  const [consultorios, setConsultorios] =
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

  const [
    nuevoConsultorio,
    setNuevoConsultorio,
  ] = useState({
    Num_con: "",
    Piso: "",
    Bloque: "",
    ID_sede: "",
  });

  useEffect(() => {
    cargarConsultorios();
  }, []);

  const cargarConsultorios =
    async () => {
      try {
        const data =
          await getConsultorios();

        console.log(data);

        setConsultorios(data);
      } catch (error) {
        console.error(
          "Error cargando consultorios:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

  const guardarConsultorio =
    async () => {
      try {
        const data = {
          ...nuevoConsultorio,

          Piso:
            nuevoConsultorio.Piso === ""
              ? undefined
              : Number(
                  nuevoConsultorio.Piso
                ),

          ID_sede:
            nuevoConsultorio.ID_sede === ""
              ? undefined
              : Number(
                  nuevoConsultorio.ID_sede
                ),
        };

        if (editando) {
          await updateConsultorio(
            idEditar,
            data
          );

          alert(
            "Consultorio actualizado correctamente"
          );
        } else {
          await createConsultorio(
            data
          );

          alert(
            "Consultorio creado correctamente"
          );
        }

        setNuevoConsultorio({
          Num_con: "",
          Piso: "",
          Bloque: "",
          ID_sede: "",
        });

        setEditando(false);
        setIdEditar(null);

        setMostrarFormulario(
          false
        );

        await cargarConsultorios();
      } catch (error) {
        console.error(error);

        alert(
          "Error guardando consultorio"
        );
      }
    };

  const editarConsultorio = (
    consultorio
  ) => {
    const id =
      consultorio.ID_consultorio ??
      consultorio.id_consultorio ??
      consultorio.id;

    console.log(
      "ID DETECTADO:",
      id
    );

    setIdEditar(id);

    setNuevoConsultorio({
      Num_con:
        consultorio.Num_con || "",

      Piso:
        consultorio.Piso ?? "",

      Bloque:
        consultorio.Bloque || "",

      ID_sede:
        consultorio.ID_sede ?? "",
    });

    setEditando(true);

    setMostrarFormulario(true);
  };

  const eliminarConsultorio =
    async (id) => {
      if (
        !window.confirm(
          "¿Eliminar consultorio?"
        )
      )
        return;

      try {
        await deleteConsultorio(id);

        alert(
          "Consultorio eliminado correctamente"
        );

        await cargarConsultorios();
      } catch (error) {
        console.error(error);

        alert(
          "Error eliminando consultorio"
        );
      }
    };

  return (
    <MainLayout>
      <h1>Consultorios</h1>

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
        Nuevo Consultorio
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
              ? "Editar Consultorio"
              : "Crear Consultorio"}
          </h3>

          <input
            placeholder="Número"
            value={
              nuevoConsultorio.Num_con
            }
            onChange={(e) =>
              setNuevoConsultorio({
                ...nuevoConsultorio,
                Num_con:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="Piso"
            value={
              nuevoConsultorio.Piso
            }
            onChange={(e) =>
              setNuevoConsultorio({
                ...nuevoConsultorio,
                Piso:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="Bloque"
            value={
              nuevoConsultorio.Bloque
            }
            onChange={(e) =>
              setNuevoConsultorio({
                ...nuevoConsultorio,
                Bloque:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="ID Sede"
            value={
              nuevoConsultorio.ID_sede
            }
            onChange={(e) =>
              setNuevoConsultorio({
                ...nuevoConsultorio,
                ID_sede:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <button
            onClick={
              guardarConsultorio
            }
          >
            {editando
              ? "Actualizar Consultorio"
              : "Guardar Consultorio"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando consultorios...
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
              <th>Número</th>
              <th>Piso</th>
              <th>Bloque</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {consultorios.map(
              (
                c,
                index
              ) => (
                <tr
                  key={
                    c.ID_consultorio ??
                    index
                  }
                >
                  <td>
                    {c.Num_con ||
                      "-"}
                  </td>

                  <td>
                    {c.Piso ??
                      "-"}
                  </td>

                  <td>
                    {c.Bloque ||
                      "-"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editarConsultorio(
                          c
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        eliminarConsultorio(
                          c.ID_consultorio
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

export default Consultorios;