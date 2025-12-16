// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/pacientes/Dashboard";
import Agendamentos from "./pages/pacientes/Agendamentos";
import Configuracoes from "./components/Configuracoes";
import AgendaMensal from "./pages/pacientes/AgendaMensal";
import Financeiro from "./pages/pacientes/Financeiro";
import SecretariaEletronica from "./pages/SecretariaEletronica";
import PacientesPesq from "./pages/medicos/PacientesPesq";

// Área Do Gerente
import HomeGerencia from "./pages/gerencia/homeGerencia";
import CadastroMedicos from "./pages/gerencia/CadastroMedicos";
import Usuarios from "./pages/gerencia/Usuarios";
import Atendentes from "./pages/gerencia/Atendentes"


// 🔹 Área do médico: página principal que abre os modais
import PacientesMedico from "./pages/medicos/PacientesMedico";
// Prontuário como página separada (se você ainda quiser manter)

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ÁREA PACIENTES / SECRETARIA */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/pacientes" element={<SecretariaEletronica />} />
        <Route path="/agendamentos" element={<Agendamentos />} />
        <Route path="/configuracoes" element={<Configuracoes />} />
        <Route path="/agenda" element={<AgendaMensal />} />
        <Route path="/financeiro" element={<Financeiro />} />

        {/* ÁREA MÉDICOS */}
        {/* Tela principal do médico: lista de pacientes + modais */}
        <Route path="/medico" element={<PacientesMedico />} />
        <Route path="/medico/pacientes" element={<PacientesPesq />} />

        {/* ========== GERÊNCIA ========== */}
        <Route path="/gerencia" element={<HomeGerencia />} />
        <Route path="/gerencia/medicos" element={<CadastroMedicos />} />
        <Route path="/gerencia/usuarios" element={<Usuarios />} />
        <Route path="/atendentes" element={<Atendentes />} />


        {/* Opcional: página de prontuários isolada */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
