import React, { useState, useEffect } from "react";
import {
  X,
  CalendarDays,
  Clock,
  User,
  Phone,
  FileText,
  Send,
  CreditCard,
} from "lucide-react";
import { format } from "date-fns";

// ---- TIPOS ----
interface Cliente {
  id: number | string;
  nome: string;
  telefone: string;
}

interface ModalNovoAgendamentoProps {
  aberto: boolean;
  onClose: () => void;
  dataPadrao?: Date;
  clientes?: Cliente[];
  onSalvar?: (dados: {
    data: string;
    hora: string;
    pacienteId?: number | string;
    paciente: string;
    telefone: string;
    procedimento: string;
    observacoes: string;
    canalContato: "whatsapp" | "ligacao" | "outro";
    formaPagamento?:
      | "pix"
      | "cartao_credito"
      | "cartao_debito"
      | "dinheiro"
      | "boleto"
      | "outro";
    tipoPagamento?: "avista" | "parcelado";
    valorTotal?: string;
    numeroParcelas?: string;
    vaiPagarAgora?: "sim" | "nao";
    motivoNaoPagamento?: string;
    dataPrevistaPagamento?: string;
  }) => void;
}

const ModalNovoAgendamento: React.FC<ModalNovoAgendamentoProps> = ({
  aberto,
  onClose,
  dataPadrao,
  clientes = [],
  onSalvar,
}) => {
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [paciente, setPaciente] = useState("");
  const [pacienteId, setPacienteId] = useState<string | number | undefined>(
    undefined
  );
  const [telefone, setTelefone] = useState("");
  const [procedimento, setProcedimento] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [canalContato, setCanalContato] =
    useState<"whatsapp" | "ligacao" | "outro">("whatsapp");

  // 💰 estados de pagamento
  const [formaPagamento, setFormaPagamento] =
    useState<
      "pix" | "cartao_credito" | "cartao_debito" | "dinheiro" | "boleto" | "outro"
    >("pix");
  const [tipoPagamento, setTipoPagamento] =
    useState<"avista" | "parcelado">("avista");
  const [valorTotal, setValorTotal] = useState("");
  const [numeroParcelas, setNumeroParcelas] = useState("");

  // ⚠️ novo: controle se vai pagar agora
  const [vaiPagarAgora, setVaiPagarAgora] = useState<"sim" | "nao" | null>(null);
  const [motivoNaoPagamento, setMotivoNaoPagamento] = useState("");
  const [dataPrevistaPagamento, setDataPrevistaPagamento] = useState("");

  // Formatar valor como moeda BR (aceita só números)
  const formatarValor = (valor: string) => {
    const apenasNumeros = valor.replace(/\D/g, "");
    if (!apenasNumeros) return "";

    const numero = parseFloat(apenasNumeros) / 100;

    return numero.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Quando abrir o modal, seta a data padrão
  useEffect(() => {
    if (aberto && dataPadrao) {
      setData(format(dataPadrao, "yyyy-MM-dd"));
    }
  }, [aberto, dataPadrao]);

  // Fechar com ESC
  useEffect(() => {
    if (!aberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [aberto, onClose]);

  // Selecionar cliente
  const handleSelecionarCliente = (idStr: string) => {
    if (!idStr) {
      setPacienteId(undefined);
      setPaciente("");
      setTelefone("");
      return;
    }

    const id = isNaN(Number(idStr)) ? idStr : Number(idStr);
    setPacienteId(id);

    const cliente = clientes.find((c) => String(c.id) === String(id));
    if (cliente) {
      setPaciente(cliente.nome);
      setTelefone(cliente.telefone || "");
    }
  };

  if (!aberto) return null;

  const handleSalvar = () => {
    if (!data || !hora || !paciente) {
      alert("Preencha pelo menos Data, Horário e Paciente.");
      return;
    }

    const dados = {
      data,
      hora,
      pacienteId,
      paciente,
      telefone,
      procedimento,
      observacoes,
      canalContato,
            vaiPagarAgora: vaiPagarAgora ?? undefined,
      // Só envia info de pagamento se for "sim"
      formaPagamento: vaiPagarAgora === "sim" ? formaPagamento : undefined,
      tipoPagamento: vaiPagarAgora === "sim" ? tipoPagamento : undefined,
      valorTotal: vaiPagarAgora === "sim" ? valorTotal : undefined,
      numeroParcelas:
        vaiPagarAgora === "sim" && tipoPagamento === "parcelado"
          ? numeroParcelas
          : undefined,
      // Se NÃO vai pagar agora → motivo e data prevista
      motivoNaoPagamento:
        vaiPagarAgora === "nao" ? motivoNaoPagamento : undefined,
      dataPrevistaPagamento:
        vaiPagarAgora === "nao" ? dataPrevistaPagamento : undefined,
    };

    if (onSalvar) {
      onSalvar(dados);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      // clicar no fundo também fecha
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* modal um pouco menor + altura limitada + layout em coluna */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-lg max-h-[90vh] mx-4 overflow-hidden flex flex-col">
        {/* Cabeçalho (fixo) */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Novo agendamento
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
              Preencha os dados principais para registrar o atendimento.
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

        {/* Corpo (rolável) */}
        <div className="flex-1 overflow-y-auto px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Data */}
          <div>
            <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              <CalendarDays size={14} />
              Data
            </label>
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Horário */}
          <div>
            <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              <Clock size={14} />
              Horário
            </label>
            <input
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Paciente */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              <User size={14} />
              Paciente
            </label>

            {clientes.length > 0 ? (
              <>
                <select
                  value={pacienteId ? String(pacienteId) : ""}
                  onChange={(e) => handleSelecionarCliente(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="">Selecione um paciente...</option>
                  {clientes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>

                {paciente && (
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">
                    Paciente selecionado:{" "}
                    <span className="font-semibold">{paciente}</span>
                  </p>
                )}
              </>
            ) : (
              <input
                type="text"
                value={paciente}
                onChange={(e) => setPaciente(e.target.value)}
                placeholder="Nome completo do paciente"
                className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            )}
          </div>

          {/* Telefone */}
          <div>
            <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              <Phone size={14} />
              Telefone / WhatsApp
            </label>
            <input
              type="text"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(64) 9 9999-9999"
              className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Procedimento */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              <FileText size={14} />
              Procedimento
            </label>
            <input
              type="text"
              value={procedimento}
              onChange={(e) => setProcedimento(e.target.value)}
              placeholder="Ex: Limpeza + profilaxia, avaliação, clareamento..."
              className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Canal de contato */}
          <div className="md:col-span-2">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Canal principal de contato
            </span>
            <div className="mt-2 flex gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setCanalContato("whatsapp")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs border transition ${
                  canalContato === "whatsapp"
                    ? "bg-emerald-500 text-white border-emerald-600"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
                }`}
              >
                <Send size={14} />
                WhatsApp
              </button>

              <button
                type="button"
                onClick={() => setCanalContato("ligacao")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs border transition ${
                  canalContato === "ligacao"
                    ? "bg-sky-500 text-white border-sky-600"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
                }`}
              >
                <Phone size={14} />
                Ligação
              </button>

              <button
                type="button"
                onClick={() => setCanalContato("outro")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs border transition ${
                  canalContato === "outro"
                    ? "bg-violet-500 text-white border-violet-600"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
                }`}
              >
                Outro
              </button>
            </div>
          </div>

          {/* 💰 INFORMAÇÕES DE PAGAMENTO */}
          <div className="md:col-span-2 mt-2 border-t border-slate-200 dark:border-slate-700 pt-3">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard
                size={16}
                className="text-slate-600 dark:text-slate-300"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Pagamento
              </span>
            </div>

            {/* Pergunta: vai pagar agora? */}
            <div className="mb-3">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                O cliente já vai pagar agora?
              </p>
              <div className="mt-1 flex gap-4 text-xs text-slate-700 dark:text-slate-200">
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    value="sim"
                    checked={vaiPagarAgora === "sim"}
                    onChange={() => setVaiPagarAgora("sim")}
                    className="h-3 w-3"
                  />
                  Sim
                </label>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    value="nao"
                    checked={vaiPagarAgora === "nao"}
                    onChange={() => setVaiPagarAgora("nao")}
                    className="h-3 w-3"
                  />
                  Não
                </label>
              </div>
            </div>

            {/* SE SIM → Forma, tipo, valor, parcelas */}
            {vaiPagarAgora === "sim" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Forma de pagamento */}
                  <div>
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Forma de pagamento
                    </label>
                    <select
                      value={formaPagamento}
                      onChange={(e) =>
                        setFormaPagamento(
                          e.target.value as typeof formaPagamento
                        )
                      }
                      className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      <option value="pix">PIX</option>
                      <option value="cartao_credito">Cartão de crédito</option>
                      <option value="cartao_debito">Cartão de débito</option>
                      <option value="dinheiro">Dinheiro</option>
                      <option value="boleto">Boleto</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  {/* Tipo: à vista / parcelado */}
                  <div>
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Tipo de pagamento
                    </label>
                    <div className="mt-1 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setTipoPagamento("avista")}
                        className={`flex-1 px-3 py-1.5 rounded-full text-xs border transition ${
                          tipoPagamento === "avista"
                            ? "bg-emerald-500 text-white border-emerald-600"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        À vista
                      </button>
                      <button
                        type="button"
                        onClick={() => setTipoPagamento("parcelado")}
                        className={`flex-1 px-3 py-1.5 rounded-full text-xs border transition ${
                          tipoPagamento === "parcelado"
                            ? "bg-sky-500 text-white border-sky-600"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        Parcelado
                      </button>
                    </div>
                  </div>
                </div>

                {/* Valor total + parcelas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                  {/* Valor total */}
                  <div>
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Valor total (R$)
                    </label>
                    <input
                      type="text"
                      value={valorTotal}
                      onChange={(e) =>
                        setValorTotal(formatarValor(e.target.value))
                      }
                      placeholder="0,00"
                      className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {/* Número de parcelas (apenas se parcelado) */}
                  {tipoPagamento === "parcelado" && (
                    <div>
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        Número de parcelas
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={numeroParcelas}
                        onChange={(e) => setNumeroParcelas(e.target.value)}
                        placeholder="Ex: 3"
                        className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  )}
                </div>
              </>
            )}

            {/* SE NÃO → motivo + data prevista */}
            {vaiPagarAgora === "nao" && (
              <div className="mt-2 space-y-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Motivo do não pagamento
                  </label>
                  <textarea
                    value={motivoNaoPagamento}
                    onChange={(e) => setMotivoNaoPagamento(e.target.value)}
                    rows={2}
                    placeholder="Ex: vai pagar depois, esqueceu a carteira, combinar após procedimento..."
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Data prevista para pagamento
                  </label>
                  <input
                    type="date"
                    value={dataPrevistaPagamento}
                    onChange={(e) => setDataPrevistaPagamento(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Observações */}
          <div className="md:col-span-2">
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Observações
            </label>
            <textarea
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              rows={3}
              placeholder="Observações importantes sobre o atendimento, preparo do paciente, combinações, etc."
              className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-50 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            />
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-2 bg-slate-50 dark:bg-slate-800/60">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs md:text-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSalvar}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs md:text-sm hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 transition"
          >
            Salvar agendamento
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalNovoAgendamento;
