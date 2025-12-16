import React, { useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import {
  ClipboardList,
  Users,
  Clock,
  CalendarDays,
  Filter,
  FileText,
  Download,
  X,
  Stethoscope,
} from "lucide-react";

// ---------- TIPOS ----------
interface ProntuarioItem {
  id: number;
  data: string; // yyyy-mm-dd
  doenca: string;
  resumo: string;
  completo?: string;
  pdfUrl?: string; // caminho LOCAL do PDF
}

interface DetalhesPaciente {
  prontuario: string;
  prontuarioLista: ProntuarioItem[];
}

interface PacienteDia {
  id: number;
  nome: string;
  horario: string;
  motivo: string;
  detalhes: DetalhesPaciente;
}

interface DetalheAberto {
  titulo: string;
  data?: string;
  pdfUrl?: string;
}

// ---------- MOCK PACIENTE / PRONTUÁRIOS ----------
const pacienteMock: PacienteDia = {
  id: 1,
  nome: "Ana Carolina Mendes",
  horario: "14:00",
  motivo: "Avaliação",
  detalhes: {
    prontuario:
      "Paciente relata sensibilidade nos molares superiores. Última profilaxia há 8 meses.",
    prontuarioLista: [
      {
        id: 1,
        data: "2025-11-25",
        doenca: "Sensibilidade dentária",
        resumo:
          "Relata dor ao ingerir bebidas geladas. Teste de vitalidade realizado.",
        completo: `
==== PRONTUÁRIO ODONTOLÓGICO ====

(Conteúdo completo aqui, mas agora é só referência – quem manda é o PDF.)
        `,
        pdfUrl: "/pdfs/prontuario-demo.pdf",
      },
    ],
  },
};

// ---------- COMPONENTE DE CONTEÚDO (reutilizável) ----------
export const ProntuarioContent: React.FC = () => {
  const [paciente] = useState<PacienteDia | null>(pacienteMock);
  const [filtroData, setFiltroData] = useState("");
  const [filtroTexto, setFiltroTexto] = useState("");
  const [detalheAberto, setDetalheAberto] = useState<DetalheAberto | null>(
    null
  );

  const prontuariosFiltrados = (
    paciente?.detalhes.prontuarioLista || []
  ).filter((p) => {
    const matchData = filtroData ? p.data === filtroData : true;
    const matchTexto = filtroTexto
      ? (p.doenca + " " + p.resumo)
          .toLowerCase()
          .includes(filtroTexto.toLowerCase())
      : true;
    return matchData && matchTexto;
  });

  const abrirPDFEmOutraAba = () => {
    if (detalheAberto?.pdfUrl) {
      window.open(detalheAberto.pdfUrl, "_blank");
    }
  };

  return (
    <>
      <div className="w-full min-h-full bg-slate-50 dark:bg-slate-900 transition-colors">
        {/* Cabeçalho */}
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ClipboardList className="text-sky-500" />
              Prontuários
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
              Visualize e filtre os prontuários clínicos dos pacientes.
            </p>
          </div>
          {paciente && (
            <div className="text-right text-xs text-slate-500 dark:text-slate-300">
              <p>Paciente selecionado</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                {paciente.nome}
              </p>
            </div>
          )}
        </header>

        {!paciente ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            Nenhum paciente selecionado.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Card paciente */}
            <section className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-full bg-sky-100 dark:bg-sky-900/40 flex items-center justify-center">
                  <Users className="text-sky-600 dark:text-sky-300" size={22} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-300">
                    Paciente
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {paciente.nome}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Clock size={14} />
                Horário:{" "}
                <span className="font-semibold">{paciente.horario}</span>
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Motivo:{" "}
                <span className="font-semibold">{paciente.motivo}</span>
              </div>

              <div className="mt-3 rounded-xl bg-sky-50 dark:bg-sky-900/20 border border-sky-100 dark:border-sky-900/40 px-3 py-2">
                <p className="text-[11px] text-slate-600 dark:text-slate-200">
                  {paciente.detalhes.prontuario}
                </p>
              </div>
            </section>

            {/* Lista de prontuários */}
            <section className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ClipboardList className="text-sky-500" size={18} />
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Lista de prontuários
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-300">
                  <Stethoscope size={14} />
                  Uso exclusivo do médico
                </div>
              </div>

              {/* Filtros */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-slate-500" />
                  <input
                    type="date"
                    value={filtroData}
                    onChange={(e) => setFiltroData(e.target.value)}
                    className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-100"
                  />
                </div>

                <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                  <Filter size={16} className="text-slate-500" />
                  <input
                    type="text"
                    placeholder='Filtrar por "doença" ou palavras-chave'
                    value={filtroTexto}
                    onChange={(e) => setFiltroTexto(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-100"
                  />
                </div>
              </div>

              {prontuariosFiltrados.length === 0 ? (
                <p className="text-sm text-red-500">
                  Nenhum prontuário encontrado com os filtros selecionados.
                </p>
              ) : (
                <div className="space-y-3">
                  {prontuariosFiltrados.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        setDetalheAberto({
                          titulo: `Prontuário - ${p.doenca}`,
                          data: p.data,
                          pdfUrl: p.pdfUrl,
                        })
                      }
                      className="w-full text-left rounded-xl border border-sky-100 dark:border-sky-900/40 bg-sky-50/60 dark:bg-sky-900/25 px-4 py-3 hover:bg-sky-100 dark:hover:bg-sky-900/45 transition shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-sky-800 dark:text-sky-100 flex items-center gap-1.5">
                            <ClipboardList size={14} />
                            {p.doenca}
                          </p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                            {p.resumo}
                          </p>
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-300">
                          {p.data.split("-").reverse().join("/")}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* MODAL DE PDF */}
      {detalheAberto && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-5xl max-h-[90vh] rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col">
            {/* Cabeçalho do modal */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FileText size={16} className="text-sky-500" />
                  {detalheAberto.titulo}
                </h3>
                {detalheAberto.data && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-300">
                    Data: {detalheAberto.data.split("-").reverse().join("/")}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {detalheAberto.pdfUrl && (
                  <button
                    type="button"
                    onClick={abrirPDFEmOutraAba}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] bg-sky-600 hover:bg-sky-700 text-white transition"
                  >
                    <Download size={14} />
                    Abrir em outra aba
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDetalheAberto(null)}
                  className="p-1.5 rounded-full hover:bg-red-100/80 dark:hover:bg-red-900/40 text-red-500 transition"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Viewer de PDF */}
            <div className="flex-1 px-4 py-3">
              <div className="w-full h-[80vh] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900/5">
                <iframe
                  src={detalheAberto.pdfUrl || "/pdfs/prontuario-demo.pdf"}
                  title={detalheAberto.titulo}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ---------- PÁGINA COMPLETA (usa MenuLateral) ----------
const ProntuarioPage: React.FC = () => {
  return (
    <MenuLateral>
      <ProntuarioContent />
    </MenuLateral>
  );
};

export default ProntuarioPage;
