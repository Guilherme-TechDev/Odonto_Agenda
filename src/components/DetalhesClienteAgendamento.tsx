import React from "react";
import { X, Phone, CreditCard, Info, Clock } from "lucide-react";

// Mesmo tipo usado no Dashboard e na Agenda
export type PacienteDetalhe = {
  nome: string;
  telefone: string;
  horario?: string;
  data?: string;
  procedimento: string;
  statusConsulta?: string;
  formaPagamento?: string;
  statusPagamento?: string;
  valor?: string;
  detalhes?: string;
};

export interface DetalhesClientesAgendamentoProps {
  aberto: boolean;
  dados: PacienteDetalhe | null;
  onClose: () => void;
}

const DetalhesClientesAgendamento: React.FC<
  DetalhesClientesAgendamentoProps
> = ({ aberto, dados, onClose }) => {
  // se não estiver aberto ou não tiver paciente, não renderiza nada
  if (!aberto || !dados) return null;

  const numeroWhats = dados.telefone
    ?.replace(/[^\d]/g, "")
    .replace(/^0+/, "");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Info size={18} className="text-sky-500" />
              Detalhes do atendimento
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
              Informações rápidas do paciente e do pagamento.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-red-100/80 dark:hover:bg-red-900/40 text-red-500 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Corpo */}
        <div className="px-5 py-4 space-y-4 text-sm">
          {/* Nome e telefone */}
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 uppercase">
              Paciente
            </p>
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {dados.nome}
            </p>
            <div className="mt-1 flex items-center gap-2 text-slate-600 dark:text-slate-200">
              <Phone size={14} />
              <span>{dados.telefone}</span>
              {dados.telefone && (
                <a
                  href={`https://wa.me/55${numeroWhats}`}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full border border-emerald-500 text-emerald-500 text-[11px] hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          {/* Data / Hora / Procedimento */}
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-200">
              <Clock size={14} />
              <span className="text-xs">
                Horário:{" "}
                <span className="font-medium">
                  {dados.horario || "-"}
                </span>
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 uppercase">
                Procedimento
              </p>
              <p className="text-sm text-slate-800 dark:text-slate-100">
                {dados.procedimento}
              </p>
            </div>
          </div>

          {/* Status da consulta */}
          {dados.statusConsulta && (
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 uppercase">
                Status da consulta
              </p>
              <span
                className={`inline-flex px-2 py-1 rounded-full text-[11px] font-medium mt-1 ${
                  dados.statusConsulta === "Confirmado"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300"
                    : dados.statusConsulta === "A confirmar"
                    ? "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                    : "bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300"
                }`}
              >
                {dados.statusConsulta}
              </span>
            </div>
          )}

          {/* Pagamento */}
          <div className="mt-2 border-t border-slate-200 dark:border-slate-700 pt-3">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard
                size={16}
                className="text-slate-600 dark:text-slate-300"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Informações de pagamento
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-200">
              Forma:{" "}
              <span className="font-medium">
                {dados.formaPagamento || "Não informado"}
              </span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-200 mt-1">
              Situação:{" "}
              <span
                className={`font-semibold ${
                  dados.statusPagamento === "Pago"
                    ? "text-emerald-600"
                    : "text-amber-600"
                }`}
              >
                {dados.statusPagamento || "Não informado"}
              </span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-200 mt-1">
              Valor:{" "}
              <span className="font-semibold">
                {dados.valor ? `R$ ${dados.valor}` : "Não informado"}
              </span>
            </p>
          </div>

          {/* Detalhamento */}
          {dados.detalhes && (
            <div className="mt-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 uppercase">
                Detalhamento
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-200 mt-1">
                {dados.detalhes}
              </p>
            </div>
          )}
        </div>

        {/* Rodapé (se quiser adicionar botões depois) */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-700 flex justify-end bg-slate-50 dark:bg-slate-800/60">
          {/* espaço pra future action se quiser */}
        </div>
      </div>
    </div>
  );
};

export default DetalhesClientesAgendamento;
