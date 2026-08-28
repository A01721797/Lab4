import { useState } from "react";

function Formulario() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [edad, setEdad] = useState("");

  const manejarEnvio = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert(
      `Datos enviados:\nNombre: ${nombre}\nCorreo: ${correo}\nEdad: ${edad}`
    );
  };

  return (
    <div>
      <h1>Formulario de Registro</h1>

      <form onSubmit={manejarEnvio}>
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <br />
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            placeholder="Escribe tu nombre"
            required
          />
        </div>

        <br />

        <div>
          <label htmlFor="correo">Correo electrónico:</label>
          <br />
          <input
            type="email"
            id="correo"
            value={correo}
            onChange={(event) => setCorreo(event.target.value)}
            placeholder="ejemplo@correo.com"
            required
          />
        </div>

        <br />

        <div>
          <label htmlFor="edad">Edad:</label>
          <br />
          <input
            type="number"
            id="edad"
            value={edad}
            onChange={(event) => setEdad(event.target.value)}
            placeholder="20"
            min="1"
            max="100"
            required
          />
        </div>

        <br />

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Formulario;
