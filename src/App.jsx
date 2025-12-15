import { Routes, Route, Navigate } from "react-router-dom";
import Main from "./pages/Main.jsx";
import Proyectos from "./pages/Proyectos.jsx";
import SobreMi from "./pages/SobreMi.jsx";
import Contacto from "./pages/Contacto.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/proyectos" element={<Proyectos />} />
      <Route path="/sobre-mi" element={<SobreMi />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
