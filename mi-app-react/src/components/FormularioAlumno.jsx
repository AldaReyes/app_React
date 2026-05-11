import { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function FormularioAlumno() {

  // Estado del formulario
  const [formulario, setFormulario] = useState({
    nombres: "",
    apellidos: "",
    correo: "",
    numeroCuenta: "",
    promedio: "",
    pais: ""
  });

  // Estado para errores
  const [errores, setErrores] = useState({});

  // Manejar cambios
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });

  };

  // Validaciones
  const validarFormulario = () => {

    let nuevosErrores = {};

    if (!formulario.nombres.trim()) {
      nuevosErrores.nombres = "El nombre es obligatorio";
    }

    if (!formulario.apellidos.trim()) {
      nuevosErrores.apellidos = "Los apellidos son obligatorios";
    }

    if (!formulario.correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(formulario.correo)) {
      nuevosErrores.correo = "El correo no tiene un formato válido";
    }

    if (!formulario.numeroCuenta.trim()) {
      nuevosErrores.numeroCuenta = "El número de cuenta es obligatorio";
    } else if (isNaN(formulario.numeroCuenta)) {
      nuevosErrores.numeroCuenta = "El número de cuenta debe ser numérico";
    }

    if (!formulario.promedio.trim()) {
      nuevosErrores.promedio = "El promedio es obligatorio";
    } else if (isNaN(formulario.promedio) || formulario.promedio < 0 || formulario.promedio > 10) {
      nuevosErrores.promedio = "El promedio debe ser un número entre 0 y 10";
    }

    if (!formulario.pais.trim()) {
      nuevosErrores.pais = "El país es obligatorio";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  };

  // Guardar información
  const handleSubmit = async (e) => {

    e.preventDefault();

    // Validar
    if (!validarFormulario()) {
      return;
    }

    try {

      // Crear FormData con las claves esperadas por el servidor
      const formData = new FormData();
      formData.append("name", formulario.nombres);
      formData.append("lasName", formulario.apellidos);
      formData.append("email", formulario.correo);
      formData.append("account", formulario.numeroCuenta);
      formData.append("avg", formulario.promedio);
      formData.append("county", formulario.pais);

      const response = await axios.post(
        "https://masksoft.com.mx/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      console.log(response.data);

      alert("Información guardada correctamente");

      limpiarFormulario();

    } catch (error) {

      console.error(error);

      alert("Error al guardar la información");
    }
  };

  // Limpiar formulario
  const limpiarFormulario = () => {

    setFormulario({
      nombres: "",
      apellidos: "",
      correo: "",
      numeroCuenta: "",
      promedio: "",
      pais: ""
    });

    setErrores({});
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Registro de Alumno
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Nombre */}
          <div className="mb-3">

            <label className="form-label">
              Nombre(s)
            </label>

            <input
              type="text"
              name="nombres"
              className="form-control"
              value={formulario.nombres}
              onChange={handleChange}
            />

            {
              errores.nombres &&
              <small className="text-danger">
                {errores.nombres}
              </small>
            }

          </div>

          {/* Apellidos */}
          <div className="mb-3">

            <label className="form-label">
              Apellidos
            </label>

            <input
              type="text"
              name="apellidos"
              className="form-control"
              value={formulario.apellidos}
              onChange={handleChange}
            />

            {
              errores.apellidos &&
              <small className="text-danger">
                {errores.apellidos}
              </small>
            }

          </div>

          {/* Correo */}
          <div className="mb-3">

            <label className="form-label">
              Correo electrónico
            </label>

            <input
              type="email"
              name="correo"
              className="form-control"
              value={formulario.correo}
              onChange={handleChange}
            />

            {
              errores.correo &&
              <small className="text-danger">
                {errores.correo}
              </small>
            }

          </div>

          {/* Número de cuenta */}
          <div className="mb-3">

            <label className="form-label">
              Número de cuenta
            </label>

            <input
              type="text"
              name="numeroCuenta"
              className="form-control"
              value={formulario.numeroCuenta}
              onChange={handleChange}
            />

            {
              errores.numeroCuenta &&
              <small className="text-danger">
                {errores.numeroCuenta}
              </small>
            }

          </div>

          {/* Promedio */}
          <div className="mb-3">

            <label className="form-label">
              Promedio
            </label>

            <input
              type="number"
              step="0.1"
              name="promedio"
              className="form-control"
              value={formulario.promedio}
              onChange={handleChange}
            />

            {
              errores.promedio &&
              <small className="text-danger">
                {errores.promedio}
              </small>
            }

          </div>

          {/* País */}
          <div className="mb-4">

            <label className="form-label">
              País
            </label>

            <select
              name="pais"
              className="form-select"
              value={formulario.pais}
              onChange={handleChange}
            >

              <option value="">
                Seleccione un país
              </option>

              <option value="México">
                México
              </option>

              <option value="Argentina">
                Argentina
              </option>

              <option value="Colombia">
                Colombia
              </option>

              <option value="Chile">
                Chile
              </option>

            </select>

            {
              errores.pais &&
              <small className="text-danger">
                {errores.pais}
              </small>
            }

          </div>

          {/* Botones */}
          <div className="d-flex gap-3">

            <button
              type="button"
              className="btn btn-secondary w-50"
              onClick={limpiarFormulario}
            >
              Limpiar
            </button>

            <button
              type="submit"
              className="btn btn-primary w-50"
            >
              Guardar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default FormularioAlumno;