import "./App.scss";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Register from "./pages/Register";
import Login from "./pages/Login";
import Inicio from "./pages/Inicio"; 

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Ruta de registro */}
          <Route path="/" element={<Register />} />
          {/* Ruta de login */}
          <Route path="/login" element={<Login />} />
          {/* Página principal tras iniciar sesión */}
          <Route path="/inicio" element={<Inicio />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
