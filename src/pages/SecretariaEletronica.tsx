// src/pages/SecretariaEletronica.tsx
import React from "react";
import PacientesRecepcao from "./pacientes/Pacientes";
import PacientesMedico from "./medicos/PacientesMedico";

// IDs iguais aos do MenuLateral
const PERFIL = {
  BALCONISTA: 1,
  MEDICO: 2,
  GERENCIA: 3,
} as const;

type PerfilId = (typeof PERFIL)[keyof typeof PERFIL];

const SecretariaEletronica: React.FC = () => {
  const salvo = localStorage.getItem("perfilId");

  let perfilId: PerfilId;
  if (salvo === "2") perfilId = PERFIL.MEDICO;
  else if (salvo === "3") perfilId = PERFIL.GERENCIA;
  else perfilId = PERFIL.BALCONISTA; // padrão

  // 👨‍⚕️ Médico → tela específica
  if (perfilId === PERFIL.MEDICO) {
    return <PacientesMedico />;
  }

  // 👔 Gerência (por enquanto) → mesma tela da recepção
  if (perfilId === PERFIL.GERENCIA) {
    return <PacientesRecepcao />;
  }

  // 🧾 Balconista / Recepção
  return <PacientesRecepcao />;
};

export default SecretariaEletronica;
