import React, { useEffect, useState } from "react";
import data from "../data/data.json";
import Card from "../components/Card";
import Table from "../components/Table";
import Button from "../components/button";
import { useNavigate } from "react-router-dom";

type Materia = {
  materia: string;
  codigo: string;
  docente: string;
  carrera: string;
  creditos: number;
  horasSemanales: number;
  modalidad: string;
  aula: string;
  semestre: number;
  dia: string;
  horaInicio: string;
  horaFin: string;
};

type UserData = {
  name: string;
  email: string;
  password: string;
  number: string;
  type: string; 
  semestre: number; 
};

export default function Inicio() {
  const navigate = useNavigate();
  const [filteredMaterias, setFilteredMaterias] = useState<Materia[]>([]);
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    const user: UserData = JSON.parse(storedUser);
    setCurrentUser(user);

    const materias = data.filter(
    (m) =>
    m.carrera.toLowerCase() === user.type.toLowerCase() &&
    m.semestre === user.semestre
);

    setFilteredMaterias(materias);
  }, [navigate]);

  const columns = [
    { key: "codigo", label: "Código" },
    { key: "materia", label: "Materia" },
    { key: "docente", label: "Docente" },
    { key: "semestre", label: "Semestre" },
    { key: "dia", label: "Día" },
    { key: "horaInicio", label: "Inicio" },
    { key: "horaFin", label: "Fin" },
    { key: "aula", label: "Aula" },
  ];

  return (
  <div className="login-container">
    <div className="inicio-header">
      <h1>Bienvenido, {currentUser?.name?.split(" ")[0] || "Usuario"} 👋</h1>

    </div>
    {currentUser && (
  <div className="user-info-card">
    <div>
      <strong>Carrera:</strong> {currentUser.type}
    </div>
    <div>
      <strong>Semestre:</strong> {currentUser.semestre}
    </div>
    <div>
      <strong>Email:</strong> {currentUser.email}
    </div>
  </div>
)}

    <Card title={`Materias de ${currentUser?.name || "usuario"}`}>
      {filteredMaterias.length > 0 ? (
        <Table columns={columns} data={filteredMaterias} />
      ) : (
        <p style={{ textAlign: "center", color: "#666" }}>
          No se encontraron materias para tu carrera o semestre.
        </p>
      )}

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Button
          variant="primary"
          onClick={() => {
            localStorage.removeItem("currentUser");
            navigate("/login");
          }}
        >
          Cerrar sesión
        </Button>
      </div>
    </Card>
  </div>
);

}
