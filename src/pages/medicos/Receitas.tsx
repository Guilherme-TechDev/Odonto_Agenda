import React, { useState } from "react";
import {
  Pill,
  CalendarDays,
  Filter,
  FileText,
  Download,
  X,
} from "lucide-react";

// ---------- TIPOS ----------
interface ReceitaItem {
  id: number;
  data: string; // yyyy-mm-dd
  medicamento: string;
  orientacoes: string;
  pdfUrl?: string; // caminho LOCAL do PDF
}

interface DetalheAberto {
  titulo: string;
  data?: string;
  pdfUrl?: string;
}

interface ReceitasProps {
  pacienteId: number;
  nomePaciente: string;
}

// ---------- MOCK DE RECEITAS (por paciente) ----------
const receitasMockPorPaciente: Record<number, ReceitaItem[]> = {
  1: [
    {
      id: 1,
      data: "2025-11-20",
      medicamento: "Paracetamol 750 mg",
      orientacoes:
        "Tomar 1 comprimido de 8 em 8 horas em caso de dor, por até 3 dias.",
      pdfUrl: "/pdfs/receita-ana-1.pdf",
    },
    {
      id: 2,
      data: "2025-11-25",
      medicamento: "Enxaguante bucal sem álcool",
      orientacoes:
        "Usar 2x ao dia após a escovação, por 15 dias. Não ingerir.",
      pdfUrl: "/pdfs/receita-ana-2.pdf",
    },
  ],
  2: [
    {
      id: 3,
      data: "2025-10-10",
      medicamento: "Ibuprofeno 600 mg",
      orientacoes:
        "Tomar 1 comprimido de 12 em 12 horas após refeições, por 5 dias.",
      pdfUrl: "/pdfs/receita-rafael.pdf",
    },
  ],
};

const Receitas: React.FC<ReceitasProps> = ({ pacienteId, nomePaciente }) => {
  const [filtroData, setFiltroData] = useState("");
  const [filtroTexto, setFiltroTexto] = useState("");
  const [detalheAberto, setDetalheAberto] = useState<DetalheAberto | null>(
    null
  );

  const receitasPaciente = receitasMockPorPaciente[pacienteId] || [];

  const receitasFiltradas = receitasPaciente.filter((r) => {
    const matchData = filtroData ? r.data === filtroData : true;
    const matchTexto = filtroTexto
      ? (r.medicamento + " " + r.orientacoes)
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
      <div className="w-full min-h-full bg-slate-950 text-slate-50 transition-colors">
        {/* Cabeçalho */}
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-sm sm:text-base font-semibold flex items-center gap-2">
              <Pill className="text-emerald-400" />
              Receitas do paciente
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
              Visualize, filtre e acesse as receitas emitidas em PDF.
            </p>
          </div>
          <div className="text-right text-[11px] text-slate-400">
            <p>Paciente selecionado</p>
            <p className="font-semibold text-slate-50">{nomePaciente}</p>
          </div>
        </header>

        {receitasPaciente.length === 0 ? (
          <div className="rounded-2xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            Nenhuma receita registrada para este paciente.
          </div>
        ) : (
          <section className="rounded-2xl border border-emerald-800 bg-slate-950/60 p-4 shadow-sm">
            {/* Filtros */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-slate-400" />
                <input
                  type="date"
                  value={filtroData}
                  onChange={(e) => setFiltroData(e.target.value)}
                  className="px-2 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-xs text-slate-100"
                />
              </div>

              <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                <Filter size={16} className="text-slate-400" />
                <input
                  type="text"
                  placeholder='Filtrar por medicamento ou termo'
                  value={filtroTexto}
                  onChange={(e) => setFiltroTexto(e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-xs text-slate-100"
                />
              </div>
            </div>

            {/* Lista de receitas */}
            {receitasFiltradas.length === 0 ? (
              <p className="text-sm text-red-300">
                Nenhuma receita encontrada com os filtros selecionados.
              </p>
            ) : (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {receitasFiltradas.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() =>
                      setDetalheAberto({
                        titulo: `Receita - ${r.medicamento}`,
                        data: r.data,
                        pdfUrl: r.pdfUrl,
                      })
                    }
                    className="w-full text-left rounded-xl border border-emerald-700 bg-emerald-900/30 px-4 py-3 hover:bg-emerald-900/60 transition shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-emerald-200 flex items-center gap-1.5">
                          <Pill size={14} />
                          {r.medicamento}
                        </p>
                        <p className="text-[11px] text-slate-100 mt-0.5 line-clamp-2">
                          {r.orientacoes}
                        </p>
                      </div>
                      <span className="text-[11px] text-emerald-200/80">
                        {r.data.split("-").reverse().join("/")}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {/* ---------- MODAL DE PDF ---------- */}
      {detalheAberto && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl flex flex-col">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                  <FileText size={16} className="text-emerald-400" />
                  {detalheAberto.titulo}
                </h3>
                {detalheAberto.data && (
                  <p className="text-[11px] text-slate-400">
                    Data: {detalheAberto.data.split("-").reverse().join("/")}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {detalheAberto.pdfUrl && (
                  <button
                    type="button"
                    onClick={abrirPDFEmOutraAba}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white transition"
                  >
                    <Download size={14} />
                    Abrir em outra aba
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setDetalheAberto(null)}
                  className="p-1.5 rounded-full hover:bg-red-900/40 text-red-300 transition"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 px-4 py-3">
              <div className="w-full h-[80vh] rounded-xl overflow-hidden border border-slate-800 bg-slate-900/40">
                <iframe
                  src={detalheAberto.pdfUrl || "/pdfs/receita-exemplo.pdf"}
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

export default Receitas;
