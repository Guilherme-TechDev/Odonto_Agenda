import React, { useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Info } from "lucide-react";
import DetalhesClientesAgendamento from "../../components/DetalhesClienteAgendamento";
import type { PacienteDetalhe } from "../../components/DetalhesClienteAgendamento";

const Financeiro: React.FC = () => {
  const [mostrarPendentes, setMostrarPendentes] = useState(false);
  const [mostrarPagos, setMostrarPagos] = useState(false);
  const [pacienteSelecionado, setPacienteSelecionado] =
    useState<PacienteDetalhe | null>(null);

  // ------------------- DADOS MOCKADOS --------------------
  const pagamentosPendentes: PacienteDetalhe[] = [
    {
      nome: "Bruno Almeida Silva",
      telefone: "(64) 9 8112-3344",
      horario: "15:10",
      procedimento: "Avaliação + Raio-X",
      statusConsulta: "Confirmado",
      formaPagamento: "Cartão de crédito",
      statusPagamento: "Em aberto",
      valor: "280,00",
      detalhes: "Consulta realizada porém o pagamento ainda não foi efetuado.",
    },
    {
      nome: "João Pedro Nunes",
      telefone: "(64) 9 9345-2211",
      horario: "09:00",
      procedimento: "Limpeza",
      statusConsulta: "Confirmado",
      formaPagamento: "PIX",
      statusPagamento: "Pendente",
      valor: "200,00",
      detalhes: "Paciente confirmou comparecimento mas não pagou.",
    },
  ];

  const pagamentosConfirmados: PacienteDetalhe[] = [
    {
      nome: "Ana Carolina Mendes",
      telefone: "(64) 9 9234-1122",
      horario: "14:30",
      procedimento: "Profilaxia",
      statusConsulta: "Confirmado",
      formaPagamento: "PIX",
      statusPagamento: "Pago",
      valor: "320,00",
      detalhes: "Pagamento realizado via PIX.",
    },
    {
      nome: "Carla Rodrigues",
      telefone: "(64) 9 9988-2211",
      horario: "11:00",
      procedimento: "Restauração",
      statusConsulta: "Confirmado",
      formaPagamento: "Dinheiro",
      statusPagamento: "Pago",
      valor: "450,00",
      detalhes: "Pagamento efetuado em dinheiro.",
    },
  ];

  const abrirDetalhes = (dados: PacienteDetalhe) => {
    setPacienteSelecionado(dados);
  };

  const fecharDetalhes = () => setPacienteSelecionado(null);

  return (
    <MenuLateral>
      <div className="w-full h-full">
        {/* TÍTULO */}
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Financeiro
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Controle de pagamentos realizados e pendentes.
        </p>

        {/* -------------------- CARDS RESUMO -------------------- */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* PENDENTES */}
          <button
            type="button"
            onClick={() => {
              setMostrarPendentes(!mostrarPendentes);
              setMostrarPagos(false);
            }}
            className={`bg-white dark:bg-slate-800 border rounded-xl px-4 py-4 text-left transition
              ${
                mostrarPendentes
                  ? "border-rose-400 shadow-sm"
                  : "border-slate-200 dark:border-slate-700 hover:border-rose-300"
              }`}
          >
            <p className="text-xs text-slate-600 dark:text-slate-100">
              Pendentes
            </p>
            <p className="text-3xl font-semibold text-rose-600">
              {pagamentosPendentes.length}
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-300">
              Pacientes confirmados que ainda não pagaram
            </p>
          </button>

          {/* PAGOS */}
          <button
            type="button"
            onClick={() => {
              setMostrarPagos(!mostrarPagos);
              setMostrarPendentes(false);
            }}
            className={`bg-white dark:bg-slate-800 border rounded-xl px-4 py-4 text-left transition
              ${
                mostrarPagos
                  ? "border-emerald-400 shadow-sm"
                  : "border-slate-200 dark:border-slate-700 hover:border-emerald-300"
              }`}
          >
            <p className="text-xs text-slate-500 dark:text-slate-300">Pagos</p>
            <p className="text-3xl font-semibold text-emerald-600">
              {pagamentosConfirmados.length}
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-300">
              Pagamentos confirmados e finalizados
            </p>
          </button>
        </div>

        {/* -------------------- LISTA PENDENTES -------------------- */}
        {mostrarPendentes && (
          <div className="mt-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Pagamentos Pendentes
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Pacientes confirmados que ainda não pagaram.
              </p>
            </div>

            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/40">
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Paciente
                  </th>
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Telefone
                  </th>
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Valor
                  </th>
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Ação
                  </th>
                </tr>
              </thead>

              <tbody>
                {pagamentosPendentes.map((p) => (
                  <tr
                    key={p.nome}
                    className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-2 text-slate-800 dark:text-white">
                      {p.nome}
                    </td>
                    <td className="px-4 py-2 text-slate-600 dark:text-white">
                      {p.telefone}
                    </td>
                    <td className="px-4 py-2 text-slate-600 dark:text-white">
                      R$ {p.valor}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        onClick={() => abrirDetalhes(p)}
                        className="inline-flex items-center gap-1 px-3 py-1 border border-rose-500 text-rose-600 dark:text-rose-300 dark:border-rose-400 rounded-full text-xs hover:bg-rose-50 dark:hover:bg-rose-900/30 transition"
                      >
                        <Info size={14} />
                        Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* -------------------- LISTA PAGOS -------------------- */}
        {mostrarPagos && (
          <div className="mt-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Pagamentos Confirmados
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Pagamentos já recebidos.
              </p>
            </div>

            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/40">
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Paciente
                  </th>
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Telefone
                  </th>
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Valor
                  </th>
                  <th className="px-4 py-2 text-left text-xs text-slate-500 dark:text-slate-200">
                    Ação
                  </th>
                </tr>
              </thead>

              <tbody>
                {pagamentosConfirmados.map((p) => (
                  <tr
                    key={p.nome}
                    className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-2 text-slate-800 dark:text-white">
                      {p.nome}
                    </td>
                    <td className="px-4 py-2 text-slate-600 dark:text-white">
                      {p.telefone}
                    </td>
                    <td className="px-4 py-2 text-slate-600 dark:text-white">
                      R$ {p.valor}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        onClick={() => abrirDetalhes(p)}
                        className="inline-flex items-center gap-1 px-3 py-1 border border-emerald-500 text-emerald-600 dark:text-emerald-300 dark:border-emerald-400 rounded-full text-xs hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition"
                      >
                        <Info size={14} />
                        Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* MODAL DE DETALHES */}
        <DetalhesClientesAgendamento
          aberto={!!pacienteSelecionado}
          dados={pacienteSelecionado}
          onClose={fecharDetalhes}
        />
      </div>
    </MenuLateral>
  );
};

export default Financeiro;
