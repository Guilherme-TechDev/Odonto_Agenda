import React, { useMemo, useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import DetalhesClientesAgendamento, { type PacienteDetalhe,} from "../../components/DetalhesClienteAgendamento";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";

// ---- Tipagem dos agendamentos mockados por dia ----
interface AgendamentoDia {
  dia: number;
  mes: number; // 0-11
  ano: number;
  pacientes: PacienteDetalhe[];
}

// ---- Feriados fixos nacionais (Brasil) ----
const FERIADOS_FIXOS = [
  { dia: 1, mes: 0, nome: "Confraternização Universal" }, // 01/01
  { dia: 21, mes: 3, nome: "Tiradentes" }, // 21/04
  { dia: 1, mes: 4, nome: "Dia do Trabalho" }, // 01/05
  { dia: 7, mes: 8, nome: "Independência do Brasil" }, // 07/09
  { dia: 12, mes: 9, nome: "Nossa Senhora Aparecida" }, // 12/10
  { dia: 2, mes: 10, nome: "Finados" }, // 02/11
  { dia: 15, mes: 10, nome: "Proclamação da República" }, // 15/11
  { dia: 25, mes: 11, nome: "Natal" }, // 25/12
];

function obterFeriado(date: Date) {
  const dia = date.getDate();
  const mes = date.getMonth();
  return FERIADOS_FIXOS.find((f) => f.dia === dia && f.mes === mes) || null;
}

function mesmaData(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// ---- MOCK de agendamentos (exemplo) ----
const agendamentosMock: AgendamentoDia[] = [
  {
    dia: 5,
    mes: 10, // Novembro (0-based)
    ano: 2025,
    pacientes: [
      {
        nome: "Ana Carolina Mendes",
        telefone: "(64) 9 9234-1122",
        horario: "08:00",
        procedimento: "Avaliação inicial",
        statusConsulta: "Confirmado",
        formaPagamento: "PIX",
        statusPagamento: "Pago",
        valor: "200,00",
        detalhes:
          "Consulta de avaliação inicial com explicação do plano de tratamento.",
      },
      {
        nome: "Bruno Almeida Silva",
        telefone: "(64) 9 8112-3344",
        horario: "09:30",
        procedimento: "Limpeza + profilaxia",
        statusConsulta: "A confirmar",
        formaPagamento: "Cartão de crédito",
        statusPagamento: "Em aberto",
        valor: "320,00",
        detalhes:
          "Procedimento de limpeza completa com profilaxia e orientações de higiene.",
      },
    ],
  },
  {
    dia: 12,
    mes: 10,
    ano: 2025,
    pacientes: [
      {
        nome: "Carla Rodrigues",
        telefone: "(64) 9 9988-2211",
        horario: "11:00",
        procedimento: "Restauração em dente molar",
        statusConsulta: "Confirmado",
        formaPagamento: "Dinheiro",
        statusPagamento: "Pago",
        valor: "450,00",
        detalhes: "Restauração em dente 36 com resina composta.",
      },
    ],
  },
  {
    dia: 25,
    mes: 11, // Dezembro
    ano: 2025,
    pacientes: [
      {
        nome: "Diego Santos",
        telefone: "(64) 9 9777-4455",
        horario: "14:30",
        procedimento: "Clareamento consultório",
        statusConsulta: "Confirmado",
        formaPagamento: "Cartão de débito",
        statusPagamento: "Pago",
        valor: "600,00",
        detalhes:
          "Sessão de clareamento em consultório com reforço de orientações pós-procedimento.",
      },
    ],
  },
];

// ---- Tipo interno para montar as células do calendário ----
interface DiaCalendario {
  date: Date | null;
  numeroDia: number | null;
  ehHoje: boolean;
  ehDomingo: boolean;
  feriado: { nome: string } | null;
  pacientes: PacienteDetalhe[];
}

const nomesSemana = ["D", "S", "T", "Q", "Q", "S", "S"];

const AgendaMensal: React.FC = () => {
  const hoje = new Date();

  const [mesAtual, setMesAtual] = useState(hoje.getMonth()); // 0-11
  const [anoAtual, setAnoAtual] = useState(hoje.getFullYear());

  const [diaSelecionado, setDiaSelecionado] = useState<Date | null>(null);
  const [pacientesDiaSelecionado, setPacientesDiaSelecionado] = useState<
    PacienteDetalhe[]
  >([]);
  const [pacienteDetalhe, setPacienteDetalhe] =
    useState<PacienteDetalhe | null>(null);

  const nomeMesAno = useMemo(() => {
    return new Date(anoAtual, mesAtual, 1).toLocaleDateString("pt-BR", {
      month: "long",
      year: "numeric",
    });
  }, [mesAtual, anoAtual]);

  const semanas = useMemo(() => {
    const primeiroDiaSemana = new Date(anoAtual, mesAtual, 1).getDay(); // 0 = domingo
    const numDias = new Date(anoAtual, mesAtual + 1, 0).getDate();

    const cells: DiaCalendario[] = [];

    // Dias em branco antes do dia 1
    for (let i = 0; i < primeiroDiaSemana; i++) {
      cells.push({
        date: null,
        numeroDia: null,
        ehHoje: false,
        ehDomingo: false,
        feriado: null,
        pacientes: [],
      });
    }

    for (let dia = 1; dia <= numDias; dia++) {
      const data = new Date(anoAtual, mesAtual, dia);
      const ehHoje = mesmaData(data, hoje);
      const ehDomingo = data.getDay() === 0;
      const feriado = obterFeriado(data);

      const registro = agendamentosMock.find(
        (a) => a.dia === dia && a.mes === mesAtual && a.ano === anoAtual
      );

      cells.push({
        date: data,
        numeroDia: dia,
        ehHoje,
        ehDomingo,
        feriado,
        pacientes: registro?.pacientes ?? [],
      });
    }

    // Completar até múltiplo de 7
    while (cells.length % 7 !== 0) {
      cells.push({
        date: null,
        numeroDia: null,
        ehHoje: false,
        ehDomingo: false,
        feriado: null,
        pacientes: [],
      });
    }

    // Quebrar em semanas (linhas)
    const linhas: DiaCalendario[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      linhas.push(cells.slice(i, i + 7));
    }

    return linhas;
  }, [mesAtual, anoAtual, hoje]);

  const irParaMesAnterior = () => {
    setMesAtual((prev) => {
      if (prev === 0) {
        setAnoAtual((a) => a - 1);
        return 11;
      }
      return prev - 1;
    });
    setDiaSelecionado(null);
    setPacientesDiaSelecionado([]);
  };

  const irParaProximoMes = () => {
    setMesAtual((prev) => {
      if (prev === 11) {
        setAnoAtual((a) => a + 1);
        return 0;
      }
      return prev + 1;
    });
    setDiaSelecionado(null);
    setPacientesDiaSelecionado([]);
  };

  const voltarHoje = () => {
    setMesAtual(hoje.getMonth());
    setAnoAtual(hoje.getFullYear());
    setDiaSelecionado(hoje);

    // Carregar pacientes do dia de hoje se existir no mock
    const registroHoje = agendamentosMock.find(
      (a) =>
        a.dia === hoje.getDate() &&
        a.mes === hoje.getMonth() &&
        a.ano === hoje.getFullYear()
    );
    setPacientesDiaSelecionado(registroHoje?.pacientes ?? []);
  };

  const selecionarDia = (dia: DiaCalendario) => {
    if (!dia.date || dia.feriado) {
      // se for feriado ou célula vazia, não permite seleção para agendamento
      setDiaSelecionado(dia.date);
      setPacientesDiaSelecionado([]);
      return;
    }

    setDiaSelecionado(dia.date);
    setPacientesDiaSelecionado(dia.pacientes);
  };

  const feriadoSelecionado =
    diaSelecionado && obterFeriado(diaSelecionado) ? obterFeriado(diaSelecionado) : null;

  return (
    <MenuLateral>
      <div className="w-full h-full bg-slate-50 dark:bg-slate-900 transition-colors">
        {/* HEADER / CONTROLE DE MÊS */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Agenda mensal
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              Visualize todos os atendimentos do mês e navegue entre períodos.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={irParaMesAnterior}
              className="flex items-center justify-center w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100 capitalize">
              {nomeMesAno}
            </div>

            <button
              type="button"
              onClick={irParaProximoMes}
              className="flex items-center justify-center w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <ChevronRight size={18} />
            </button>

            <button
              type="button"
              onClick={voltarHoje}
              className="ml-2 px-3 py-1 rounded-full text-xs font-medium border border-sky-500 text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-900/40 transition"
            >
              Hoje
            </button>
          </div>
        </div>

        {/* LAYOUT: CALENDÁRIO + LATERAL */}
        <div className="grid grid-cols-1 lg:grid-cols-[2.1fr,1.2fr] gap-4">
          {/* CALENDÁRIO */}
          <section className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 md:p-4">
            {/* Cabeçalho dos dias da semana */}
            <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1">
              {nomesSemana.map((d) => (
                <span key={d} className="uppercase">
                  {d}
                </span>
              ))}
            </div>

            <div className="space-y-2">
              {semanas.map((semana, idxSem) => (
                <div key={idxSem} className="grid grid-cols-7 gap-1">
                  {semana.map((dia, idxDia) => {
                    if (!dia.numeroDia) {
                      // célula vazia (fora do mês)
                      return (
                        <div
                          key={`${idxSem}-${idxDia}`}
                          className="min-h-[70px] rounded-lg border border-transparent"
                        />
                      );
                    }

                    const isSelecionado =
                      diaSelecionado && dia.date && mesmaData(dia.date, diaSelecionado);

                    let classesBg =
                      "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-sky-400 dark:hover:border-sky-400";
                    if (dia.feriado) {
                      classesBg =
                        "bg-red-100 border border-red-300 text-red-800 hover:border-red-400";
                    } else if (dia.ehDomingo) {
                      classesBg =
                        "bg-rose-50 border border-rose-300 text-rose-800 hover:border-rose-400";
                    }

                    if (isSelecionado) {
                      classesBg +=
                        " ring-2 ring-sky-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-900";
                    }

                    const qtdAgendamentos = dia.pacientes.length;

                    return (
                      <button
                        key={`${idxSem}-${idxDia}`}
                        type="button"
                        onClick={() => selecionarDia(dia)}
                        className={`relative flex flex-col items-start justify-start p-2 rounded-lg text-xs min-h-[80px] transition ${classesBg}`}
                      >
                        <div className="w-full flex items-center justify-between gap-1">
                          <span className="font-semibold">
                            {dia.numeroDia}
                          </span>
                          {/* badge de quantidade */}
                          {qtdAgendamentos > 0 && !dia.feriado && (
                            <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[10px] font-medium">
                              {qtdAgendamentos} ag.
                            </span>
                          )}
                        </div>

                        {/* Feriado */}
                        {dia.feriado && (
                          <p className="mt-1 text-[11px] font-semibold">
                            {dia.feriado.nome}
                          </p>
                        )}

                        {/* Status de funcionamento */}
                        {dia.feriado ? (
                          <p className="mt-1 text-[11px] font-semibold">
                            Feriado – clínica fechada
                          </p>
                        ) : qtdAgendamentos === 0 ? (
                          <p className="mt-1 text-[10px] text-slate-400">
                            Sem agendamentos
                          </p>
                        ) : (
                          <ul className="mt-1 space-y-0.5 text-[10px] text-slate-700 dark:text-slate-200 text-left w-full">
                            {dia.pacientes.slice(0, 2).map((p) => (
                              <li key={p.nome} className="truncate">
                                <span className="font-medium">
                                  {p.horario}{" "}
                                </span>
                                – {p.nome}
                              </li>
                            ))}
                            {qtdAgendamentos > 2 && (
                              <li className="text-[9px] text-slate-500 dark:text-slate-400">
                                + {qtdAgendamentos - 2} agendamentos
                              </li>
                            )}
                          </ul>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </section>

          {/* LATERAL – DETALHES DO DIA */}
          <section className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Detalhes do dia
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  Veja todos os pacientes agendados para o dia selecionado.
                </p>
              </div>
            </div>

            <div className="mb-3">
              {diaSelecionado ? (
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 capitalize">
                  {diaSelecionado.toLocaleDateString("pt-BR", {
                    weekday: "long",
                    day: "2-digit",
                    month: "long",
                  })}
                </p>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  Nenhum dia selecionado.
                </p>
              )}

              {feriadoSelecionado && (
                <p className="mt-1 text-xs font-semibold text-red-600">
                  {feriadoSelecionado.nome} – clínica fechada
                </p>
              )}
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              {(!diaSelecionado || feriadoSelecionado) && (
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  {feriadoSelecionado
                    ? "Não há atendimentos nesse dia, pois é feriado."
                    : "Selecione um dia do calendário para ver os agendamentos."}
                </p>
              )}

              {diaSelecionado &&
                !feriadoSelecionado &&
                pacientesDiaSelecionado.length === 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-300">
                    Nenhum agendamento para este dia.
                  </p>
                )}

              {diaSelecionado &&
                !feriadoSelecionado &&
                pacientesDiaSelecionado.map((p) => (
                  <div
                    key={`${p.nome}-${p.horario}`}
                    className="flex items-start justify-between gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {p.nome}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-300">
                        Horário:{" "}
                        <span className="font-medium">{p.horario}</span>
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-300">
                        Procedimento:{" "}
                        <span className="font-medium">{p.procedimento}</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPacienteDetalhe(p)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] border border-sky-500 text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-900/40 transition"
                    >
                      <Info size={13} />
                      Detalhes
                    </button>
                  </div>
                ))}
            </div>
          </section>
        </div>

        {/* MODAL DE DETALHES DO PACIENTE (reutilizado do Dashboard) */}
        <DetalhesClientesAgendamento
          aberto={!!pacienteDetalhe}
          dados={pacienteDetalhe}
          onClose={() => setPacienteDetalhe(null)}
        />
      </div>
    </MenuLateral>
  );
};

export default AgendaMensal;
