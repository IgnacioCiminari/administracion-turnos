import PiePagina from "./components/PiePagina.jsx";
import Encabezado from './components/Encabezado.jsx';
import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import { Turnos } from "./pages/Turnos.jsx";
import { NuevoTurno } from "./pages/NuevoTurno.jsx";
import { ModificarTurno } from "./pages/ModificarTurno.jsx";
import { Populares } from "./pages/Populares.jsx";
import { SeleccionarTurno } from "./pages/SeleccionarTurno.jsx";

function App() {

  // lógica funcional previa a la construcción del resultado renderizable del componente


  return (
    <>
      <BrowserRouter>
      <Encabezado />
      <Routes>
        <Route path="/" element={<Navigate to="/turnos" replace />} />
        <Route path="/turnos" element={<Turnos />} />
        <Route path="/turnos" element={<Turnos />} />
        <Route path="/turno-nuevo" element={<NuevoTurno />} />
        <Route path="/turno-nuevo/:id" element={<NuevoTurno />} />
        <Route path="/turno-modificar" element={<SeleccionarTurno />} />
        <Route path="/turno-modificar/:id" element={<ModificarTurno />} />
        <Route path="/populares" element={<Populares />} />
      </Routes>
      <PiePagina />
      </BrowserRouter>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </>
  );
}

export default App;
