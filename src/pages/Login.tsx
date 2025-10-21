import { useState } from "react";
import "../App.scss";
import { useNavigate } from "react-router-dom";
import Button from "../components/button"; 

type UserData = {
  name: string;
  email: string;
  password: string;
  number: string;
  type: string;
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const storedUsers = localStorage.getItem("users");

    if (!storedUsers) {
      setError("No hay usuarios registrados 😅");
      return;
    }

    const users: UserData[] = JSON.parse(storedUsers);

    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      navigate("/inicio");
    } else {
      setError("Usuario o contraseña incorrectos 😕");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Iniciar Sesión</h2>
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

          
          <Button type="submit" variant="success">
            Entrar
          </Button>

          {error && <p className="login-error">{error}</p>}
        </form>
        
        <Button variant="primary" onClick={() => navigate("/")}>
          Ir al Registro
        </Button>
      </div>
    </div>
  );
}
