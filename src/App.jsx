import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";

import Dashboard from "./Dashboard";
import Servicios from "./Servicios";
import Portafolio from "./Portafolio";
import Soporte from "./Soporte";
import ProyectoDetalle from "./ProyectoDetalle";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/soporte" element={<Soporte />} />
        <Route path="/proyectos/:codigo" element={<ProyectoDetalle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;