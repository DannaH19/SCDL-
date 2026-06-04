import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getEps,
  createEps,
  updateEps,
  deleteEps,
} from "../services/epsService";

function Eps() {
  const [eps, setEps] = useState([]);
  const [loading, setLoading] = useState(true);

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [modoEdicion, setModoEdicion] =
    useState(false);

  const [idEditar, setIdEditar] =
    useState(null);

  const [nuevaEps, setNuevaEps] =
    useState({
      Nom_eps: "",
      NIT: "",
      tip_regimen: "Contributivo",
    });

  useEffect(() => {
    cargarEps();
  }, []);

  const cargarEps = async () => {
    try {
      const data = await getEps();

      console.log(data);

      setEps(data);
    } catch (error) {
      console.error(
        "Error cargando EPS:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const guardarEps = async () => {
    try {
      if (modoEdicion) {

        console.log(
          "ID A EDITAR:",
          idEditar
        );

        await updateEps(
          idEditar,
          nuevaEps
        );

        alert(
          "EPS actualizada correctamente"
        );
      } else {
        await createEps(
          nuevaEps
        );

        alert(
          "EPS creada correctamente"
        );
      }

      setNuevaEps({
        Nom_eps: "",
        NIT: "",
        tip_regimen:
          "Contributivo",
      });

      setModoEdicion(false);

      setIdEditar(null);

      setMostrarFormulario(false);

      await cargarEps();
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

  const editarEps = (eps) => {

    console.log("EPS:", eps);

    setModoEdicion(true);

   const id =
  eps.ID_eps ??
  eps.Id_Eps ??
  eps.ID_EPS ??
  eps.id_eps ??
  eps.id;

    console.log(
      "ID DETECTADO:",
      id
    );

    setIdEditar(id);

    setNuevaEps({
      Nom_eps:
        eps.Nom_eps || "",
      NIT: eps.NIT || "",
      tip_regimen:
        eps.tip_regimen ||
        "Contributivo",
    });

    setMostrarFormulario(true);
  };

  const eliminarEps = async (id) => {
    const confirmar =
      window.confirm(
        "¿Deseas eliminar esta EPS?"
      );

    if (!confirmar) return;

    try {
      await deleteEps(id);

      alert(
        "EPS eliminada correctamente"
      );

      await cargarEps();
    } catch (error) {
      console.error(error);

      alert(
        "Error eliminando EPS"
      );
    }
  };

  return (
    <MainLayout>
      <h1>EPS</h1>

      <button
        onClick={() => {
          setMostrarFormulario(
            !mostrarFormulario
          );

          if (
            mostrarFormulario
          ) {
            setModoEdicion(
              false
            );

            setIdEditar(
              null
            );

            setNuevaEps({
              Nom_eps: "",
              NIT: "",
              tip_regimen:
                "Contributivo",
            });
          }
        }}
        style={{
          marginBottom: "15px",
        }}
      >
        Nueva EPS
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
            {modoEdicion
              ? "Editar EPS"
              : "Crear EPS"}
          </h3>

          <input
            placeholder="Nombre EPS"
            value={
              nuevaEps.Nom_eps
            }
            onChange={(e) =>
              setNuevaEps({
                ...nuevaEps,
                Nom_eps:
                  e.target.value,
              })
            }
          />

          <br />
          <br />

          <input
            placeholder="NIT"
            value={
              nuevaEps.NIT
            }
            onChange={(e) =>
              setNuevaEps({
                ...nuevaEps,
                NIT: e.target.value,
              })
            }
          />

          <br />
          <br />

          <select
            value={
              nuevaEps.tip_regimen
            }
            onChange={(e) =>
              setNuevaEps({
                ...nuevaEps,
                tip_regimen:
                  e.target.value,
              })
            }
          >
            <option value="Contributivo">
              Contributivo
            </option>

            <option value="Subsidiado">
              Subsidiado
            </option>

            <option value="Especial">
              Especial
            </option>
          </select>

          <br />
          <br />

          <button
            onClick={
              guardarEps
            }
          >
            {modoEdicion
              ? "Actualizar EPS"
              : "Guardar EPS"}
          </button>
        </div>
      )}

      {loading ? (
        <p>
          Cargando EPS...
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
              <th>EPS</th>
              <th>NIT</th>
              <th>Régimen</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {eps.map((e, index) => (
              <tr
                key={
  e.ID_eps ??
  e.Id_Eps ??
  e.ID_EPS ??
  e.id_eps ??
  e.id ??
  index
}
              >
                <td>
                  {e.Nom_eps}
                </td>

                <td>
                  {e.NIT || "-"}
                </td>

                <td>
                  {e.tip_regimen}
                </td>

                <td>
                  <button
                    onClick={() =>
                      editarEps(e)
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
  eliminarEps(
    e.ID_eps ??
    e.Id_Eps ??
    e.ID_EPS ??
    e.id_eps ??
    e.id
  )
}
                  >
                    Eliminar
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

export default Eps;