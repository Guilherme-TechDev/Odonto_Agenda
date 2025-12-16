import { useState, useMemo } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { DayPicker } from "react-day-picker";
import { ptBR } from "date-fns/locale";
import "react-day-picker/dist/style.css";
import { format, parseISO } from "date-fns";
import { PlusCircle } from "lucide-react";
import ModalNovoAgendamento from "../../components/ModalNovoAgendamento";

interface Agendamento {
  id: number;
  hora: string;
  paciente: string;
  procedimento: string;
  telefone: string;
}

// ---------------- AGENDAMENTOS MOCK ----------------
const agendamentosMock: Record<string, Agendamento[]> = {
  "2025-11-12": [
    {
      id: 1,
      hora: "08:00",
      paciente: "Ana Carolina Mendes",
      procedimento: "Avaliação inicial",
      telefone: "(64) 9 9123-4455",
    },
    {
      id: 2,
      hora: "09:30",
      paciente: "Rafael Costa",
      procedimento: "Raio-X + limpeza",
      telefone: "(64) 9 9888-2211",
    },
  ],
  "2025-12-01": [
    {
      id: 101,
      hora: "08:00",
      paciente: "Mariana Oliveira",
      procedimento: "Limpeza + Profilaxia",
      telefone: "(64) 9 9122-3344",
    },
    {
      id: 102,
      hora: "09:15",
      paciente: "João Pedro Nunes",
      procedimento: "Avaliação + Raio-X",
      telefone: "(64) 9 9988-1122",
    },
    {
      id: 103,
      hora: "10:40",
      paciente: "Larissa Fernandes",
      procedimento: "Clareamento consultório",
      telefone: "(64) 9 9877-5566",
    },
    {
      id: 104,
      hora: "13:30",
      paciente: "Carlos Alberto Souza",
      procedimento: "Restauração dente 36",
      telefone: "(64) 9 9112-8899",
    },
    {
      id: 105,
      hora: "15:00",
      paciente: "Paula Castro",
      procedimento: "Revisão pós-canal",
      telefone: "(64) 9 9456-7711",
    },
  ],
};

// ---------------- FERIADOS ----------------
const feriadosBrasil: Record<string, string> = {
  "2025-11-01": "Dia de Todos os Santos",
  "2025-11-14": "Feriado de Exemplo",
  "2025-12-25": "Natal",
};

const feriadoDates = Object.keys(feriadosBrasil).map((d) => parseISO(d));

// função para achar o PRÓXIMO DIA ÚTIL (não sábado/domingo e não feriado)
const getProximoDiaUtil = (data: Date): Date => {
  let dia = new Date(data);

  // segurança: limita o loop a 365 dias
  for (let i = 0; i < 365; i++) {
    dia.setDate(dia.getDate() + 1);
    const dow = dia.getDay(); // 0 = domingo, 6 = sábado
    const key = format(dia, "yyyy-MM-dd");

    const ehFimDeSemana = dow === 0 || dow === 6;
    const ehFeriado = Boolean(feriadosBrasil[key]);

    if (!ehFimDeSemana && !ehFeriado) {
      return dia;
    }
  }

  // fallback (não deve chegar aqui)
  return dia;
};

// tipo para controlar estado de pagamento por agendamento
type StatusPagamento = "Pago" | "Pendente";

interface InfoPagamento {
  status: StatusPagamento;
  motivo?: string;
  prazo?: string;
  dataPromessa?: string; // yyyy-MM-dd
  formaPagamento?: string;
  valor?: string;
}

const Agendamentos: React.FC = () => {
  const hoje = new Date();

  const [dataSelecionada, setDataSelecionada] = useState<Date>(hoje);
  const [mostrarModalFeriado, setMostrarModalFeriado] = useState(false);
  const [feriadoDoDia, setFeriadoDoDia] = useState("");
  const [mostrarNovoAgendamento, setMostrarNovoAgendamento] = useState(false);

  // estado dos pagamentos (por id de agendamento)
  const [pagamentos, setPagamentos] = useState<Record<number, InfoPagamento>>(
    {}
  );

  // modal de pagamento
  const [agendamentoEdicao, setAgendamentoEdicao] =
    useState<Agendamento | null>(null);
  const [statusPagamento, setStatusPagamento] =
    useState<StatusPagamento>("Pago");
  const [motivoNaoPagamento, setMotivoNaoPagamento] = useState("");
  const [prazoPagamento, setPrazoPagamento] = useState("");
  const [dataPromessaPagamento, setDataPromessaPagamento] = useState("");
  const [formaPagamento, setFormaPagamento] = useState("");
  const [valorPagamento, setValorPagamento] = useState("");

  const dataFormatada = format(dataSelecionada, "yyyy-MM-dd");

  const agendamentosDia: Agendamento[] = useMemo(() => {
    return agendamentosMock[dataFormatada] || [];
  }, [dataFormatada]);

  const aoSelecionarDia = (dia: Date) => {
    const selecionado = dia ?? new Date();
    const key = format(selecionado, "yyyy-MM-dd");
    const feriado = feriadosBrasil[key];

    setDataSelecionada(selecionado);

    if (feriado) {
      setFeriadoDoDia(feriado);
      setMostrarModalFeriado(true);
    }
  };

  // quando o usuário clicar em "Não" no modal de feriado
  const irParaProximoDiaUtil = () => {
    const proximo = getProximoDiaUtil(dataSelecionada);
    setDataSelecionada(proximo);
    setMostrarModalFeriado(false);
    setFeriadoDoDia("");
  };

  // quando clicar em "Sim" (manter o dia de feriado)
  const manterDiaFeriado = () => {
    setMostrarModalFeriado(false);
    setFeriadoDoDia("");
  };

  // ---------- CONTROLE DO MODAL DE PAGAMENTO ----------
  const abrirModalPagamento = (agendamento: Agendamento) => {
    const infoExistente = pagamentos[agendamento.id];

    setAgendamentoEdicao(agendamento);
    setStatusPagamento(infoExistente?.status ?? "Pago");
    setMotivoNaoPagamento(infoExistente?.motivo ?? "");
    setPrazoPagamento(infoExistente?.prazo ?? "");
    setDataPromessaPagamento(infoExistente?.dataPromessa ?? "");
    setFormaPagamento(infoExistente?.formaPagamento ?? "");
    setValorPagamento(infoExistente?.valor ?? "");
  };

  const fecharModalPagamento = () => {
    setAgendamentoEdicao(null);
    setMotivoNaoPagamento("");
    setPrazoPagamento("");
    setDataPromessaPagamento("");
    setFormaPagamento("");
    setValorPagamento("");
  };

  const salvarPagamento = () => {
    if (!agendamentoEdicao) return;

    setPagamentos((prev) => ({
      ...prev,
      [agendamentoEdicao.id]: {
        status: statusPagamento,
        motivo: statusPagamento === "Pendente" ? motivoNaoPagamento : undefined,
        prazo: statusPagamento === "Pendente" ? prazoPagamento : undefined,
        dataPromessa:
          statusPagamento === "Pendente" ? dataPromessaPagamento : undefined,
        formaPagamento:
          statusPagamento === "Pago" ? formaPagamento || "Não informado" : undefined,
        valor: statusPagamento === "Pago" ? valorPagamento || undefined : undefined,
      },
    }));

    fecharModalPagamento();
  };

  return (
    <MenuLateral>
      <div className="w-full h-full bg-slate-50 dark:bg-slate-900 transition-colors px-6 py-6">
        {/* TÍTULO + BOTÃO NOVO AGENDAMENTO */}
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Agendamentos
        </h1>
        <div className="flex items-center justify-between mt-1 mb-6">
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Selecione um dia no calendário e visualize todos os horários
            disponíveis.
          </p>

          <button
            onClick={() => setMostrarNovoAgendamento(true)}
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            <PlusCircle size={18} />
            Novo agendamento
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CALENDÁRIO (MENOR) */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700 p-3 max-w-sm">
            <DayPicker
              mode="single"
              selected={dataSelecionada}
              onSelect={(day) => day && aoSelecionarDia(day)}
              locale={ptBR}
              weekStartsOn={0}
              modifiers={{
                hoje,
                feriado: feriadoDates,
              }}
              modifiersClassNames={{
                selected:
                  "bg-sky-500 text-white rounded-full !important shadow",
                hoje:
                  "border border-sky-500 text-sky-600 font-bold rounded-full",
                feriado:
                  "border border-red-500 text-red-600 font-semibold rounded-full",
              }}
              className="text-slate-900 dark:text-slate-100 text-[10px]"
              styles={{
                caption: {
                  color: "inherit",
                  paddingTop: 2,
                  paddingBottom: 2,
                },
                caption_label: {
                  fontSize: "0.70rem",
                  fontWeight: 600,
                },
                table: {
                  margin: "0 auto",
                },
                head_row: {
                  fontSize: "0.55rem",
                },
                head_cell: {
                  padding: "0.18rem 0.10rem",
                },
                row: {
                  marginTop: 1,
                },
                day: {
                  width: 20,
                  height: 20,
                  margin: 1,
                  fontSize: "0.60rem",
                  borderRadius: "999px",
                },
              }}
            />

            {/* LEGENDA */}
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-sky-500 border border-sky-600" />
                <span>Hoje</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-red-600 border border-red-700" />
                <span>Feriado</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-blue-700 border border-blue-800" />
                <span>Selecionado</span>
              </div>
            </div>
          </div>

          {/* TABELA DE AGENDAMENTOS */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow p-4">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100 mb-3">
              Agendamentos de {format(dataSelecionada, "dd/MM/yyyy")}
            </h2>

            {agendamentosDia.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Nenhum agendamento para este dia.
              </p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-900/30 text-slate-600 dark:text-slate-300">
                    <th className="text-left px-3 py-2">Horário</th>
                    <th className="text-left px-3 py-2">Paciente</th>
                    <th className="text-left px-3 py-2">Procedimento</th>
                    <th className="text-left px-3 py-2">Contato</th>
                    <th className="text-left px-3 py-2">Pagamento</th>
                    <th className="text-left px-3 py-2">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {agendamentosDia.map((a) => {
                    const infoPag = pagamentos[a.id];

                    return (
                      <tr
                        key={a.id}
                        className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/40"
                      >
                        <td className="px-3 py-2 text-slate-800 dark:text-slate-100">
                          {a.hora}
                        </td>
                        <td className="px-3 py-2 text-slate-800 dark:text-slate-100">
                          {a.paciente}
                        </td>
                        <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                          {a.procedimento}
                        </td>
                        <td className="px-3 py-2">
                          <a
                            href={`https://wa.me/55${a.telefone.replace(
                              /[^\d]/g,
                              ""
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1 text-xs rounded-full border border-emerald-500 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition"
                          >
                            WhatsApp
                          </a>
                        </td>
                        <td className="px-3 py-2">
                          {infoPag ? (
                            <span
                              className={`inline-flex px-2 py-1 rounded-full text-[11px] font-medium ${
                                infoPag.status === "Pago"
                                  ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300"
                                  : "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                              }`}
                            >
                              {infoPag.status}
                              {infoPag.status === "Pago" && infoPag.formaPagamento
                                ? ` • ${infoPag.formaPagamento}`
                                : ""}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                              Sem registro
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => abrirModalPagamento(a)}
                            className="px-3 py-1 text-xs rounded-full border border-sky-500 text-sky-600 dark:text-sky-300 dark:border-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/40 transition"
                          >
                            Marcar pagamento
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* MODAL DE FERIADO - SIM / NÃO */}
        {mostrarModalFeriado && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-6 max-w-sm mx-4">
              <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
                ⚠ Dia de feriado
              </h3>

              <p className="text-sm text-slate-700 dark:text-slate-200 mb-4">
                O dia selecionado é feriado:{" "}
                <span className="font-bold">{feriadoDoDia}</span>.
                <br />
                Deseja manter o agendamento neste dia?
              </p>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={irParaProximoDiaUtil}
                  className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition"
                >
                  Não
                </button>

                <button
                  type="button"
                  onClick={manterDiaFeriado}
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-sm transition"
                >
                  Sim
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL NOVO AGENDAMENTO (o seu componente completo) */}
      {mostrarNovoAgendamento && (
        <ModalNovoAgendamento
          aberto={mostrarNovoAgendamento}
          onClose={() => setMostrarNovoAgendamento(false)}
          dataPadrao={dataSelecionada}
          onSalvar={(dados) => {
            console.log("Agendamento salvo (mock):", dados);
            // depois você integra no backend ou atualiza o mock
          }}
        />
      )}

      {/* MODAL PARA MARCAR PAGAMENTO */}
      {agendamentoEdicao && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-md mx-4 p-5">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
              Pagamento do paciente
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-300 mb-3">
              {agendamentoEdicao.paciente} - {agendamentoEdicao.hora} (
              {format(dataSelecionada, "dd/MM/yyyy")})
            </p>

            {/* Pergunta principal */}
            <div className="mb-3">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                O cliente já vai pagar agora?
              </p>
              <div className="flex items-center gap-3 text-sm">
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    name="statusPagamento"
                    value="Pago"
                    checked={statusPagamento === "Pago"}
                    onChange={() => setStatusPagamento("Pago")}
                    className="h-3 w-3"
                  />
                  <span className="text-slate-700 dark:text-slate-200">
                    Sim, vai pagar agora
                  </span>
                </label>

                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    name="statusPagamento"
                    value="Pendente"
                    checked={statusPagamento === "Pendente"}
                    onChange={() => setStatusPagamento("Pendente")}
                    className="h-3 w-3"
                  />
                  <span className="text-slate-700 dark:text-slate-200">
                    Não, pagamento depois
                  </span>
                </label>
              </div>
            </div>

                  <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={fecharModalPagamento}
                className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={salvarPagamento}
                className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs sm:text-sm hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600 transition"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </MenuLateral>
  );
};

export default Agendamentos;
