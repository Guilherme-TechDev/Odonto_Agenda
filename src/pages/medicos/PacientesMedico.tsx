import React, { useEffect, useMemo, useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import {
  Users,
  Clock,
  ClipboardList,
  Pill,
  Wallet,
  History,
  Stethoscope,
  X,
} from "lucide-react";

import Receitas from "./Receitas";
import Orcamentos from "./Orcamentos";
import { ProntuarioContent } from "./Prontuario";

// ------------ TIPOS ------------
interface HistoricoConsulta {
  id: number;
  data: string; // yyyy-mm-dd
  procedimento: string;
  observacoes: string;
}

interface Paciente {
  id: number;
  nome: string;
  horario: string; // HH:MM
  motivo: string;
  resumoProntuario: string;
  historicoConsultas: HistoricoConsulta[];
}

type ModalTipo = "prontuario" | "receitas" | "orcamentos" | null;

// ------------ MOCK DE PACIENTES ------------
const pacientesMock: Paciente[] = [
  {
    id: 1,
    nome: "Ana Carolina Mendes",
    horario: "08:00",
    motivo: "Avaliação",
    resumoProntuario:
      "Relata sensibilidade nos molares superiores. Última profilaxia há 8 meses.",
    historicoConsultas: [
      {
        id: 1,
        data: "2025-08-10",
        procedimento: "Profilaxia",
        observacoes: "Profilaxia completa realizada, sem intercorrências.",
      },
    ],
  },
  {
    id: 2,
    nome: "Rafael Costa",
    horario: "09:30",
    motivo: "Limpeza + raio-X",
    resumoProntuario:
      "Paciente com histórico de acúmulo de tártaro. Avaliação radiográfica recente.",
    historicoConsultas: [],
  },
  {
    id: 3,
    nome: "Mariana Souza",
    horario: "11:00",
    motivo: "Avaliação ortodôntica",
    resumoProntuario:
      "Queixa estética em região anterior. Mordida cruzada leve.",
    historicoConsultas: [],
  },
  {
    id: 4,
    nome: "Carlos Lima",
    horario: "14:00",
    motivo: "Dor aguda",
    resumoProntuario:
      "Relata dor intensa em molar inferior direito há 3 dias, pior à noite.",
    historicoConsultas: [],
  },
  {
    id: 5,
    nome: "Isabela Ferreira",
    horario: "16:30",
    motivo: "Revisão de tratamento",
    resumoProntuario:
      "Retorno pós tratamento restaurador em região posterior superior.",
    historicoConsultas: [],
  },
];

// ------------ FRASES / AJUDANTES ------------
const FRASES_MOTIVACIONAIS = [
  "Cada paciente hoje é uma oportunidade de transformar um sorriso.",
  "Pequenos cuidados hoje evitam grandes problemas amanhã.",
  "Um atendimento calmo transmite segurança para o paciente.",
  "Sorriso saudável, paciente confiante.",
  "Seu cuidado faz diferença na qualidade de vida dos pacientes.",
  "Organização e atenção aos detalhes são seus maiores aliados.",
];

function horarioParaMinutos(horario: string): number {
  const [h, m] = horario.split(":").map(Number);
  return h * 60 + m;
}

function getIndicePacienteMaisProximo(pacientes: Paciente[]): number {
  if (pacientes.length === 0) return -1;

  const agora = new Date();
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();

  let melhorIndice = 0;
  let melhorDiferenca = Infinity;

  pacientes.forEach((pac, index) => {
    const m = horarioParaMinutos(pac.horario);
    const diff = Math.abs(m - minutosAgora);
    if (diff < melhorDiferenca) {
      melhorDiferenca = diff;
      melhorIndice = index;
    }
  });

  return melhorIndice;
}

function getSaudacaoPorHora(hora: number): string {
  if (hora >= 5 && hora < 12) return "Bom dia";
  if (hora >= 12 && hora < 18) return "Boa tarde";
  return "Boa noite";
}

// ------------ COMPONENTE PRINCIPAL ------------
const PacientesMedico: React.FC = () => {
  const [modalAberto, setModalAberto] = useState<ModalTipo>(null);
  const [saudacao, setSaudacao] = useState("");
  const [fraseMotivacional, setFraseMotivacional] = useState("");

  const [pacienteSelecionadoId, setPacienteSelecionadoId] =
    useState<number | null>(() => {
      if (pacientesMock.length === 0) return null;
      const idx = getIndicePacienteMaisProximo(pacientesMock);
      return idx >= 0 ? pacientesMock[idx].id : pacientesMock[0].id;
    });

  const pacienteSelecionado = useMemo(
    () => pacientesMock.find((p) => p.id === pacienteSelecionadoId) || null,
    [pacienteSelecionadoId]
  );

  useEffect(() => {
    const agora = new Date();
    const hora = agora.getHours();
    setSaudacao(getSaudacaoPorHora(hora));

    const indice = agora.getDate() % FRASES_MOTIVACIONAIS.length;
    setFraseMotivacional(FRASES_MOTIVACIONAIS[indice]);
  }, []);

  const abrirModal = (tipo: ModalTipo) => {
    if (!pacienteSelecionado) return;
    setModalAberto(tipo);
  };

  const fecharModal = () => setModalAberto(null);

  const getTituloModal = () => {
    if (!modalAberto || !pacienteSelecionado) return "";
    if (modalAberto === "prontuario")
      return `Prontuário - ${pacienteSelecionado.nome}`;
    if (modalAberto === "receitas")
      return `Receitas - ${pacienteSelecionado.nome}`;
    if (modalAberto === "orcamentos")
      return `Orçamentos - ${pacienteSelecionado.nome}`;
    return "";
  };

  return (
    <MenuLateral>
      {/* 🔹 Fundo da área principal cobrindo a tela toda, claro/escuro */}
      <div className="flex-1 min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors">
        <div className="w-full px-6 pb-8 pt-4">
          {/* Cabeçalho principal */}
          <header className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-semibold flex items-center gap-2">
                <Stethoscope className="text-sky-500" />
                Área do Médico
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Lista de pacientes do dia e acesso rápido aos documentos do
                atendimento.
              </p>
            </div>

            {/* Saudação + frase motivacional */}
            <div className="text-right text-xs max-w-xs">
              <p className="font-semibold text-slate-900 dark:text-slate-50">
                {saudacao}, Dr. Guilherme
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-300 mt-1">
                {fraseMotivacional}
              </p>
            </div>
          </header>

          {pacientesMock.length === 0 ? (
            <div className="rounded-2xl border border-red-500/40 bg-red-100 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-200">
              Nenhum paciente agendado para hoje.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* COLUNA 1 – LISTA DE PACIENTES */}
              <section className="lg:col-span-1 rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-4 shadow-sm">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                  <Users size={16} className="text-sky-500" />
                  Pacientes do dia
                </h2>

                <div className="flex flex-col gap-2 max-h-[70vh] overflow-y-auto pr-1">
                  {pacientesMock.map((pac) => {
                    const selecionado = pac.id === pacienteSelecionadoId;
                    return (
                      <button
                        key={pac.id}
                        type="button"
                        onClick={() => setPacienteSelecionadoId(pac.id)}
                        className={`w-full text-left rounded-xl px-3 py-2 border transition shadow-sm ${
                          selecionado
                            ? "border-sky-500 bg-sky-100 dark:bg-sky-900/40"
                            : "border-slate-300 bg-slate-50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:bg-slate-800/70"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                              {pac.nome}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {pac.motivo}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-300">
                            <Clock size={12} />
                            <span>{pac.horario}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* COLUNA 2 e 3 – DETALHES DO SELECIONADO + ACESSOS */}
              <section className="lg:col-span-2 rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-4 shadow-sm">
                {!pacienteSelecionado ? (
                  <div className="rounded-xl border border-red-500/40 bg-red-100 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-200">
                    Selecione um paciente na lista ao lado.
                  </div>
                ) : (
                  <>
                    {/* CARD DO PACIENTE SELECIONADO */}
                    <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 mb-4">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-full bg-sky-100 dark:bg-sky-500/20 flex items-center justify-center">
                            <Users className="text-sky-600 dark:text-sky-300" size={22} />
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              Paciente
                            </p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                              {pacienteSelecionado.nome}
                            </p>
                          </div>
                        </div>
                        <div className="text-right text-xs text-slate-600 dark:text-slate-300">
                          <p className="flex items-center justify-end gap-1">
                            <Clock size={12} /> {pacienteSelecionado.horario}
                          </p>
                          <p className="mt-1">
                            Motivo:{" "}
                            <span className="font-semibold">
                              {pacienteSelecionado.motivo}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="mt-2 rounded-xl bg-sky-50 dark:bg-sky-900/30 border border-sky-200 dark:border-sky-800 px-3 py-2">
                        <p className="text-[11px] text-slate-700 dark:text-slate-100">
                          {pacienteSelecionado.resumoProntuario}
                        </p>
                      </div>
                    </div>

                    {/* ACESSO RÁPIDO */}
                    <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2">
                      Acesso rápido às informações clínicas
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                      {/* PRONTUÁRIO */}
                      <button
                        type="button"
                        onClick={() => abrirModal("prontuario")}
                        className="flex flex-col items-start gap-2 rounded-xl border border-sky-700 bg-sky-900/40 px-3 py-3 hover:bg-sky-800/80 transition shadow-sm text-slate-50"
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-sky-600/30 flex items-center justify-center">
                              <ClipboardList className="text-sky-200" size={18} />
                            </div>
                            <span className="text-xs font-semibold">
                              Prontuário
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-left">
                          Abrir histórico clínico completo do paciente.
                        </p>
                      </button>

                      {/* RECEITAS */}
                      <button
                        type="button"
                        onClick={() => abrirModal("receitas")}
                        className="flex flex-col items-start gap-2 rounded-xl border border-emerald-700 bg-emerald-900/40 px-3 py-3 hover:bg-emerald-800/80 transition shadow-sm text-slate-50"
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-emerald-600/30 flex items-center justify-center">
                              <Pill className="text-emerald-200" size={18} />
                            </div>
                            <span className="text-xs font-semibold">
                              Receitas
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-left">
                          Visualizar todas as receitas emitidas em PDF.
                        </p>
                      </button>

                      {/* ORÇAMENTOS */}
                      <button
                        type="button"
                        onClick={() => abrirModal("orcamentos")}
                        className="flex flex-col items-start gap-2 rounded-xl border border-amber-700 bg-amber-900/40 px-3 py-3 hover:bg-amber-800/80 transition shadow-sm text-slate-50"
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-amber-600/30 flex items-center justify-center">
                              <Wallet className="text-amber-200" size={18} />
                            </div>
                            <span className="text-xs font-semibold">
                              Orçamentos
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-left">
                          Acompanhar os orçamentos aprovados, pendentes e
                          recusados.
                        </p>
                      </button>
                    </div>

                    {/* HISTÓRICO RESUMIDO */}
                    <div className="mt-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                      <div className="flex items-center gap-2 mb-2">
                        <History size={16} className="text-slate-500 dark:text-slate-400" />
                        <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          Histórico de consultas
                        </h4>
                      </div>

                      {(!pacienteSelecionado.historicoConsultas ||
                        pacienteSelecionado.historicoConsultas.length === 0) && (
                        <p className="text-[11px] text-red-600 dark:text-red-300">
                          Nenhuma consulta anterior registrada para este
                          paciente.
                        </p>
                      )}

                      {pacienteSelecionado.historicoConsultas.length > 0 && (
                        <div className="mt-2 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 px-4 py-3">
                          {pacienteSelecionado.historicoConsultas.map((h) => (
                            <div
                              key={h.id}
                              className="flex items-center justify-between gap-2 text-xs text-slate-800 dark:text-slate-200"
                            >
                              <div>
                                <p className="font-semibold">
                                  {h.procedimento}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {h.observacoes}
                                </p>
                              </div>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                {h.data.split("-").reverse().join("/")}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </section>
            </div>
          )}
        </div>
      </div>

      {/* FLUTUANTE – MODAIS */}
      {modalAberto && pacienteSelecionado && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-6xl max-h-[92vh] rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900">
              <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                {modalAberto === "prontuario" && (
                  <ClipboardList className="text-sky-400" size={18} />
                )}
                {modalAberto === "receitas" && (
                  <Pill className="text-emerald-400" size={18} />
                )}
                {modalAberto === "orcamentos" && (
                  <Wallet className="text-amber-400" size={18} />
                )}
                {getTituloModal()}
              </h2>
              <button
                type="button"
                onClick={fecharModal}
                className="p-1.5 rounded-full hover:bg-red-900/40 text-red-300 transition"
              >
                <X size={18} />
              </button>
            </div>

            {modalAberto === "prontuario" && (
              <div className="w-full h-full rounded-xl border border-sky-800 bg-slate-950/60 p-2 text-sm text-slate-100">
                <ProntuarioContent />
              </div>
            )}

            {modalAberto === "receitas" && (
              <div className="w-full h-full rounded-xl border border-emerald-800 bg-slate-950/60 p-2 text-sm text-slate-100">
                <Receitas
                  pacienteId={pacienteSelecionado.id}
                  nomePaciente={pacienteSelecionado.nome}
                />
              </div>
            )}

            {modalAberto === "orcamentos" && (
              <div className="w-full h-full rounded-xl border border-amber-800 bg-slate-950/60 p-2 text-sm text-slate-100">
                <Orcamentos
                  pacienteId={pacienteSelecionado.id}
                  nomePaciente={pacienteSelecionado.nome}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </MenuLateral>
  );
};

export default PacientesMedico;
