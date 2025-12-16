import React, { useState } from "react";
import { Wallet, CalendarDays, Filter, FileText, Download, X } from "lucide-react";

interface OrcamentoItem {
  id: number;
  data: string; // yyyy-mm-dd
  descricao: string;
  valorTotal: number;
  status: "Aprovado" | "Pendente" | "Recusado";
  pdfUrl?: string;
}

interface DetalheAberto {
  titulo: string;
  data?: string;
  pdfUrl?: string;
}

interface OrcamentosProps {
  pacienteId: number;
  nomePaciente: string;
}

// 🔹 MOCK: orçamentos por paciente
const orcamentosMockPorPaciente: Record<number, OrcamentoItem[]> = {
  1: [
    {
      id: 1,
      data: "2025-11-15",
      descricao: "Restauração em resina composta + profilaxia",
      valorTotal: 480.0,
      status: "Aprovado",
      pdfUrl: "/pdfs/orcamento-ana-1.pdf",
    },
    {
      id: 2,
      data: "2025-11-25",
      descricao: "Tratamento de canal + coroa provisória",
      valorTotal: 1350.0,
      status: "Pendente",
      pdfUrl: "/pdfs/orcamento-ana-2.pdf",
    },
  ],
  2: [
    {
      id: 3,
      data: "2025-10-05",
      descricao: "Limpeza completa + aplicação de flúor",
      valorTotal: 260.0,
      status: "Recusado",
      pdfUrl: "/pdfs/orcamento-rafael-1.pdf",
    },
  ],
};

const Orcamentos: React.FC<OrcamentosProps> = ({
  pacienteId,
  nomePaciente,
}) => {
  const [filtroData, setFiltroData] = useState("");
  const [filtroTexto, setFiltroTexto] = useState("");
  const [statusFiltro, setStatusFiltro] = useState<"" | "Aprovado" | "Pendente" | "Recusado">("");
  const [detalheAberto, setDetalheAberto] = useState<DetalheAberto | null>(null);

  const orcamentosPaciente = orcamentosMockPorPaciente[pacienteId] || [];

  const orcamentosFiltrados = orcamentosPaciente.filter((o) => {
    const matchData = filtroData ? o.data === filtroData : true;
    const matchTexto = filtroTexto
      ? (o.descricao + " " + o.status)
          .toLowerCase()
          .includes(filtroTexto.toLowerCase())
      : true;
    const matchStatus = statusFiltro ? o.status === statusFiltro : true;

    return matchData && matchTexto && matchStatus;
  });

  const abrirPDFEmOutraAba = () => {
    if (detalheAberto?.pdfUrl) {
      window.open(detalheAberto.pdfUrl, "_blank");
    }
  };

  const formatarValor = (valor: number) =>
    valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const corStatus = (status: OrcamentoItem["status"]) => {
    if (status === "Aprovado")
      return "text-emerald-300 bg-emerald-900/40 border-emerald-700";
    if (status === "Pendente")
      return "text-amber-200 bg-amber-900/40 border-amber-700";
    return "text-red-300 bg-red-900/40 border-red-700";
  };

  return (
    <>
      <div className="w-full min-h-full bg-slate-950 text-slate-50 transition-colors">
        {/* Cabeçalho */}
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-sm sm:text-base font-semibold flex items-center gap-2">
              <Wallet className="text-amber-400" />
              Orçamentos do paciente
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
              Acompanhe orçamentos aprovados, pendentes e recusados, com acesso aos PDFs.
            </p>
          </div>
          <div className="text-right text-[11px] text-slate-400">
            <p>Paciente selecionado</p>
            <p className="font-semibold text-slate-50">{nomePaciente}</p>
          </div>
        </header>

        {orcamentosPaciente.length === 0 ? (
          <div className="rounded-2xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            Nenhum orçamento registrado para este paciente.
          </div>
        ) : (
          <section className="rounded-2xl border border-amber-800 bg-slate-950/60 p-4 shadow-sm">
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
                  placeholder="Filtrar por descrição ou status"
                  value={filtroTexto}
                  onChange={(e) => setFiltroTexto(e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-xs text-slate-100"
                />
              </div>

              <select
                value={statusFiltro}
                onChange={(e) =>
                  setStatusFiltro(e.target.value as "" | "Aprovado" | "Pendente" | "Recusado")
                }
                className="px-2 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-xs text-slate-100"
              >
                <option value="">Todos os status</option>
                <option value="Aprovado">Aprovado</option>
                <option value="Pendente">Pendente</option>
                <option value="Recusado">Recusado</option>
              </select>
            </div>

            {/* Lista de orçamentos */}
            {orcamentosFiltrados.length === 0 ? (
              <p className="text-sm text-red-300">
                Nenhum orçamento encontrado com os filtros selecionados.
              </p>
            ) : (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {orcamentosFiltrados.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() =>
                      setDetalheAberto({
                        titulo: `Orçamento - ${o.descricao}`,
                        data: o.data,
                        pdfUrl: o.pdfUrl,
                      })
                    }
                    className="w-full text-left rounded-xl border border-amber-700 bg-amber-900/30 px-4 py-3 hover:bg-amber-900/60 transition shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-amber-200 flex items-center gap-1.5">
                          <Wallet size={14} />
                          {o.descricao}
                        </p>
                        <p className="text-[11px] text-slate-200 mt-0.5">
                          Valor total:{" "}
                          <span className="font-semibold">
                            {formatarValor(o.valorTotal)}
                          </span>
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] text-amber-200/80">
                          {o.data.split("-").reverse().join("/")}
                        </span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full border ${corStatus(
                            o.status
                          )}`}
                        >
                          {o.status}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {/* MODAL DE PDF */}
      {detalheAberto && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl flex flex-col">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                  <FileText size={16} className="text-amber-400" />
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
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] bg-amber-600 hover:bg-amber-700 text-white transition"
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
                  src={detalheAberto.pdfUrl || "/pdfs/orcamento-exemplo.pdf"}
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

export default Orcamentos;
