import React, { useState, useEffect } from "react";
import "../App.scss";
import { useNavigate } from "react-router-dom";
import Button from "../components/button";

type UserData = {
  name: string;
  email: string;
  password: string;
  number: string;
  type: string; // carrera
  semestre: number; // 🔹 nuevo campo
};

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState("");
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const [semestre, setSemestre] = useState<number>(1); 
  const [users, setUsers] = useState<UserData[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) setUsers(JSON.parse(storedUsers));
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newUser: UserData = { name, email, password, number, type, semestre };
    setUsers([...users, newUser]);

    alert("✅ Usuario registrado con éxito");

    setName("");
    setEmail("");
    setPassword("");
    setNumber("");
    setType("");
    setSemestre(1);
  };

  const handleDelete = (index: number) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Registro</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="ejemplo@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Número de teléfono</label>
            <input
              type="number"
              placeholder="0123456789"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Nombre completo</label>
            <input
              type="text"
              placeholder="Nombre y apellidos"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Carrera</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
            >
              <option value="">Selecciona una opción</option>
              <option value="Ingeniería Civil">Ingeniería Civil</option>
              <option value="Ingeniería de Sistemas">Ingeniería de Sistemas</option>
              <option value="Ingeniería Mecánica">Ingeniería Mecánica</option>
              <option value="Ingeniería Eléctrica">Ingeniería Eléctrica</option>
              <option value="Ingeniería Química">Ingeniería Química</option>
              <option value="Matemáticas">Matemáticas</option>
            </select>
          </div>

          {/* 🔹 Campo nuevo: semestre */}
          <div className="input-group">
            <label>Semestre</label>
            <input
              type="number"
              min={1}
              max={10}
              placeholder="Ejemplo: 2"
              value={semestre}
              onChange={(e) => setSemestre(Number(e.target.value))}
              required
            />
          </div>

          <Button type="submit" variant="primary">
            Guardar
          </Button>
        </form>

        <div style={{ marginTop: "15px" }}>
          <Button variant="secondary" onClick={() => navigate("/login")}>
            Ir al Login
          </Button>
        </div>

        {users.length > 0 && (
          <div className="saved-info">
            <h3>Usuarios guardados:</h3>
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Carrera</th>
                  <th>Semestre</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={index}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.type}</td>
                    <td>{user.semestre}</td>
                    <td>
                      <Button
                        variant="danger"
                        onClick={() => handleDelete(index)}
                      >
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
