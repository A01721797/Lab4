import { useState } from "react";
import {
  Table,
  Button,
  Container,
  FormGroup,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

interface Persona {
  id: number;
  nombre: string;
  empresa: string;
}

const datosIniciales: Persona[] = [
  { id: 1, nombre: "Jorge Carranza", empresa: "Tec" },
  { id: 2, nombre: "Ramon Velez", empresa: "Banorte" },
  { id: 3, nombre: "Hugo Sanchez", empresa: "Real Madrid" },
  { id: 4, nombre: "Rafael Marquez", empresa: "Barcelona" },
  { id: 5, nombre: "Carlos Alcaraz", empresa: "Mallorca" },
  { id: 6, nombre: "N. Djokovic", empresa: "Serbia" },
  { id: 7, nombre: "Sergio Perez", empresa: "Cadillac" },
  { id: 8, nombre: "Max Verstapen", empresa: "Oracle Red Bull Racing" },
  { id: 9, nombre: "Carlos Sainz", empresa: "Williams Racing" },
];

function App() {
  const [data, setData] = useState<Persona[]>(datosIniciales);

  const [modalInsertar, setModalInsertar] = useState(false);
  const [modalActualizar, setModalActualizar] = useState(false);

  const [form, setForm] = useState<Persona>({
    id: 0,
    nombre: "",
    empresa: "",
  });

  // modal insertar
  const mostrarModalInsertar = () => {
    setForm({
      id: 0,
      nombre: "",
      empresa: "",
    });

    setModalInsertar(true);
  };

  // cerrar 
  const cerrarModalInsertar = () => {
    setModalInsertar(false);
  };

  // actualizar
  const mostrarModalActualizar = (dato: Persona) => {
    setForm(dato);
    setModalActualizar(true);
  };

  const cerrarModalActualizar = () => {
    setModalActualizar(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };


  const insertar = () => {
    if (form.nombre.trim() === "" || form.empresa.trim() === "") {
      alert("Por favor llena todos los campos.");
      return;
    }

    const nuevoRegistro: Persona = {
      id: data.length > 0 ? Math.max(...data.map((d) => d.id)) + 1 : 1,
      nombre: form.nombre,
      empresa: form.empresa,
    };

    setData([...data, nuevoRegistro]);

    setModalInsertar(false);

    setForm({
      id: 0,
      nombre: "",
      empresa: "",
    });
  };

  const editar = () => {
    if (form.nombre.trim() === "" || form.empresa.trim() === "") {
      alert("Por favor llena todos los campos.");
      return;
    }

    const nuevaLista = data.map((registro) =>
      registro.id === form.id ? form : registro
    );

    setData(nuevaLista);

    setModalActualizar(false);
  };


  const eliminar = (dato: Persona) => {
    const opcion = window.confirm(
      `¿Estás seguro que deseas eliminar el elemento ${dato.id}?`
    );

    if (opcion) {
      const nuevaLista = data.filter(
        (registro) => registro.id !== dato.id
      );

      setData(nuevaLista);
    }
  };

  return (
    <>
      <Container>
        <br />

        <h1>CRUD de personas</h1>

        <br />

        <Button color="success" onClick={mostrarModalInsertar}>
          Crear
        </Button>

        <br />
        <br />

        <Table bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Empresa</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {data.map((dato) => (
              <tr key={dato.id}>
                <td>{dato.id}</td>
                <td>{dato.nombre}</td>
                <td>{dato.empresa}</td>

                <td>
                  <Button
                    color="primary"
                    onClick={() =>
                      mostrarModalActualizar(dato)
                    }
                  >
                    Editar
                  </Button>

                  {" "}

                  <Button
                    color="danger"
                    onClick={() => eliminar(dato)}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>


      <Modal
        isOpen={modalInsertar}
        toggle={cerrarModalInsertar}
      >
        <ModalHeader toggle={cerrarModalInsertar}>
          Insertar Persona
        </ModalHeader>

        <ModalBody>
          <FormGroup>
            <label>ID:</label>

            <input
              className="form-control"
              type="text"
              value={
                data.length > 0
                  ? Math.max(...data.map((d) => d.id)) + 1
                  : 1
              }
              readOnly
            />
          </FormGroup>

          <br />

          <FormGroup>
            <label>Nombre:</label>

            <input
              className="form-control"
              name="nombre"
              type="text"
              placeholder="Escribe el nombre"
              value={form.nombre}
              onChange={handleChange}
            />
          </FormGroup>

          <br />

          <FormGroup>
            <label>Empresa:</label>

            <input
              className="form-control"
              name="empresa"
              type="text"
              placeholder="Escribe la empresa"
              value={form.empresa}
              onChange={handleChange}
            />
          </FormGroup>
        </ModalBody>

        <ModalFooter>
          <Button color="primary" onClick={insertar}>
            Insertar
          </Button>

          <Button
            color="danger"
            onClick={cerrarModalInsertar}
          >
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={modalActualizar}
        toggle={cerrarModalActualizar}
      >
        <ModalHeader toggle={cerrarModalActualizar}>
          Editar Registro
        </ModalHeader>

        <ModalBody>
          <FormGroup>
            <label>ID:</label>

            <input
              className="form-control"
              type="text"
              value={form.id}
              readOnly
            />
          </FormGroup>

          <br />

          <FormGroup>
            <label>Nombre:</label>

            <input
              className="form-control"
              name="nombre"
              type="text"
              value={form.nombre}
              onChange={handleChange}
            />
          </FormGroup>

          <br />

          <FormGroup>
            <label>Empresa:</label>

            <input
              className="form-control"
              name="empresa"
              type="text"
              value={form.empresa}
              onChange={handleChange}
            />
          </FormGroup>
        </ModalBody>

        <ModalFooter>
          <Button color="primary" onClick={editar}>
            Editar
          </Button>

          <Button
            color="danger"
            onClick={cerrarModalActualizar}
          >
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

export default App;
