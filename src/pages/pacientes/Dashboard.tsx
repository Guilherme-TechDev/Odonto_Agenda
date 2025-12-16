import React, { useEffect, useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Info } from "lucide-react";
import DetalhesClientesAgendamento from "../../components/DetalhesClienteAgendamento";
import type { PacienteDetalhe } from "../../components/DetalhesClienteAgendamento";


type CardAtivo = "consultas" | "novos" | "faltas" | "retornos" | null;

const Dashboard: React.FC = () => {
  const [cardAtivo, setCardAtivo] = useState<CardAtivo>(null);
  const [saudacao, setSaudacao] = useState("");
  const [fraseMotivacional, setFraseMotivacional] = useState("");

  const [pacienteSelecionado, setPacienteSelecionado] =
    useState<PacienteDetalhe | null>(null);

  const mostrarConsultasHoje = cardAtivo === "consultas";
  const mostrarPacientesNovos = cardAtivo === "novos";
  const mostrarFaltasMes = cardAtivo === "faltas";
  const mostrarRetornos = cardAtivo === "retornos";

  // 🔹 Mensagem interativa (saudação + frase aleatória)
  useEffect(() => {
    const agora = new Date();
    const hora = agora.getHours();
    const diaSemana = agora.getDay(); // 0 = domingo, 1 = segunda, ...

    const nomeSalvo =
      localStorage.getItem("nomeUsuario") ||
      localStorage.getItem("nome") ||
      localStorage.getItem("userName") ||
      "Recepção";

    let saud = "";
    if (hora < 12) {
      saud = `Bom dia, ${nomeSalvo}`;
    } else if (hora < 18) {
      saud = `Boa tarde, ${nomeSalvo}`;
    } else {
      saud = `Boa noite, ${nomeSalvo}`;
    }

    const frasesManha = [
      "Tenha fé, todos os nossos pacientes vão aparecer hoje. 💙",
      "Começo de dia perfeito para organizar a agenda e sorrir com cada atendimento.",
      "Café tomado, sistema ligado e muitos sorrisos pra cuidar hoje!",
    ];

    const frasesTarde = [
      "Mantenha a calma, um sorriso de cada vez. 😄",
      "Boa tarde de atendimentos, que seja um turno leve e produtivo.",
      "Respira fundo, toma uma água e bora cuidar de mais alguns sorrisos.",
    ];

    const frasesNoite = [
      "Força aí, já já você encerra o dia com a sensação de dever cumprido.",
      "Noite de atendimentos bem organizados é sinônimo de clínica em paz.",
      "Finalzinho de dia, mas ainda com espaço para alguns sorrisos bem cuidados.",
    ];

    const frasesEspeciais = [
      "Sextou com agenda organizada é outra história. 😎",
      "Dia perfeito para encerrar a semana com a clínica em dia!",
    ];

    let poolFrases: string[] = [];
    if (hora < 12) {
      poolFrases = frasesManha;
    } else if (hora < 18) {
      poolFrases = frasesTarde;
    } else {
      poolFrases = frasesNoite;
    }

    if (diaSemana === 5 || diaSemana === 6) {
      poolFrases = [...poolFrases, ...frasesEspeciais];
    }

    const fraseAleatoria =
      poolFrases[Math.floor(Math.random() * poolFrases.length)];

    setSaudacao(saud);
    setFraseMotivacional(fraseAleatoria);
  }, []);

  // ---------------- DADOS MOCKADOS ----------------
  const consultasHoje = [
    {
      hora: "08:00",
      nome: "Ana Carolina Mendes",
      telefone: "(64) 9 9234-1122",
      procedimento: "Avaliação inicial",
      statusConsulta: "Confirmado",
      formaPagamento: "PIX",
      statusPagamento: "Pago",
      valor: "200,00",
      detalhes: "Consulta de avaliação inicial com explicação do plano de tratamento.",
    },
    {
      hora: "09:30",
      nome: "Bruno Almeida Silva",
      telefone: "(64) 9 8112-3344",
      procedimento: "Limpeza + profilaxia",
      statusConsulta: "A confirmar",
      formaPagamento: "Cartão de crédito",
      statusPagamento: "Em aberto",
      valor: "320,00",
      detalhes:
        "Procedimento de limpeza completa com profilaxia e orientações de higiene.",
    },
    {
      hora: "11:00",
      nome: "Carla Rodrigues",
      telefone: "(64) 9 9988-2211",
      procedimento: "Restauração em dente molar",
      statusConsulta: "Confirmado",
      formaPagamento: "Dinheiro",
      statusPagamento: "Pago",
      valor: "450,00",
      detalhes: "Restauração em dente 36 com resina composta.",
    },
    {
      hora: "14:30",
      nome: "Diego Santos",
      telefone: "(64) 9 9777-4455",
      procedimento: "Clareamento consultório",
      statusConsulta: "Confirmado",
      formaPagamento: "Cartão de débito",
      statusPagamento: "Pago",
      valor: "600,00",
      detalhes:
        "Sessão de clareamento em consultório com reforço de orientações pós-procedimento.",
    },
  ];

  const pacientesNovos = [
    {
      dataCadastro: "02/11",
      nome: "Isabela Martins",
      telefone: "(64) 9 9123-8899",
      origem: "Indicação",
      primeiraConsulta: "Agendada",
    },
    {
      dataCadastro: "05/11",
      nome: "João Pedro Nunes",
      telefone: "(64) 9 9345-2211",
      origem: "Instagram",
      primeiraConsulta: "Não agendada",
    },
    {
      dataCadastro: "12/11",
      nome: "Larissa Gomes",
      telefone: "(64) 9 9789-4455",
      origem: "Facebook",
      primeiraConsulta: "Agendada",
    },
    {
      dataCadastro: "18/11",
      nome: "Marcos Vinícius",
      telefone: "(64) 9 9654-7788",
      origem: "Google",
      primeiraConsulta: "Precisa contato",
    },
  ];

  const faltasMes = [
    {
      data: "05/11",
      nome: "Fernanda Souza",
      telefone: "(64) 9 9234-8899",
      procedimento: "Avaliação + raio-x",
      motivo: "Esqueceu o horário",
    },
    {
      data: "09/11",
      nome: "Lucas Pereira",
      telefone: "(64) 9 9988-1122",
      procedimento: "Canal dente 26",
      motivo: "",
    },
    {
      data: "14/11",
      nome: "Mariana Alves",
      telefone: "(64) 9 9777-3344",
      procedimento: "Clareamento consultório",
      motivo: "",
    },
  ];

  const retornos = [
    {
      data: "25/11",
      hora: "08:30",
      nome: "Rafael Costa",
      telefone: "(64) 9 9123-4567",
      procedimento: "Revisão pós-canal",
      status: "Confirmado",
    },
    {
      data: "25/11",
      hora: "10:00",
      nome: "Juliana Lima",
      telefone: "(64) 9 9654-7788",
      procedimento: "Retorno ortodontia",
      status: "A confirmar",
    },
    {
      data: "26/11",
      hora: "15:15",
      nome: "Pedro Henrique",
      telefone: "(64) 9 9345-6677",
      procedimento: "Reavaliação gengival",
      status: "Lembrete enviado",
    },
  ];

  // Próximos pacientes (para os cards do final)
  const proximosPacientes: PacienteDetalhe[] = [
    {
      nome: "Ana Carolina Mendes",
      telefone: "(64) 9 9234-1122",
      horario: "14:30",
      procedimento: "Limpeza + Profilaxia",
      statusConsulta: "Confirmado",
      formaPagamento: "PIX",
      statusPagamento: "Pago",
      valor: "320,00",
      detalhes:
        "Limpeza completa com profilaxia e revisão da condição periodontal.",
    },
    {
      nome: "Bruno Almeida Silva",
      telefone: "(64) 9 8112-3344",
      horario: "15:10",
      procedimento: "Avaliação + Raio-X",
      statusConsulta: "A confirmar",
      formaPagamento: "Cartão de crédito",
      statusPagamento: "Em aberto",
      valor: "280,00",
      detalhes:
        "Avaliação clínica com solicitação e leitura de radiografia inicial.",
    },
  ];

  const toggleCard = (card: CardAtivo) => {
    setCardAtivo((atual) => (atual === card ? null : card));
  };

  const abrirDetalhes = (dados: PacienteDetalhe) => {
    setPacienteSelecionado(dados);
  };

  const fecharDetalhes = () => {
    setPacienteSelecionado(null);
  };

  return (
    <MenuLateral>
      <div className="w-full h-full bg-slate-50 dark:bg-slate-900 transition-colors">
        {/* CONTAINER CENTRAL */}
        <div className="w-full px-6 pb-8 pt-4">
          {/* MENSAGEM INTERATIVA (barra do topo) */}
          {saudacao && (
            <div className="mt-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {saudacao}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
                  {fraseMotivacional}
                </p>
              </div>
            </div>
          )}

          {/* TÍTULO */}
          <header className="mt-4">
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Visão geral
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
              Resumo rápido do movimento da clínica hoje.
            </p>
          </header>

          {/* CARDS RESUMO */}
          <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* CONSULTAS HOJE */}
            <button
              type="button"
              onClick={() => toggleCard("consultas")}
              className={`bg-white dark:bg-slate-800 border rounded-xl px-4 py-3 flex flex-col gap-1 text-left transition ${
                mostrarConsultasHoje
                  ? "border-sky-400 shadow-sm"
                  : "border-slate-100 dark:border-slate-700 hover:border-sky-200 dark:hover:border-sky-400"
              }`}
            >
              <span className="text-xs text-slate-500 dark:text-slate-300">
                Consultas hoje
              </span>
              <span className="text-2xl font-semibold text-sky-600 leading-tight">
                08
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-300">
                Clique para ver detalhes
              </span>
            </button>

            {/* PACIENTES NOVOS */}
            <button
              type="button"
              onClick={() => toggleCard("novos")}
              className={`bg-white dark:bg-slate-800 border rounded-xl px-4 py-3 flex flex-col gap-1 text-left transition ${
                mostrarPacientesNovos
                  ? "border-emerald-400 shadow-sm"
                  : "border-slate-100 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-emerald-400"
              }`}
            >
              <span className="text-xs text-slate-500 dark:text-slate-300">
                Pacientes novos
              </span>
              <span className="text-2xl font-semibold text-emerald-600 leading-tight">
                12
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-300">
                Clique para ver detalhes e contato
              </span>
            </button>

            {/* FALTAS NO MÊS */}
            <button
              type="button"
              onClick={() => toggleCard("faltas")}
              className={`bg-white dark:bg-slate-800 border rounded-xl px-4 py-3 flex flex-col gap-1 text-left transition ${
                mostrarFaltasMes
                  ? "border-rose-400 shadow-sm"
                  : "border-slate-100 dark:border-slate-700 hover:border-rose-200 dark:hover:border-rose-400"
              }`}
            >
              <span className="text-xs text-slate-500 dark:text-slate-300">
                Faltas no mês
              </span>
              <span className="text-2xl font-semibold text-rose-600 leading-tight">
                03
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-300">
                Clique para ver quem faltou
              </span>
            </button>

            {/* RETORNOS AGENDADOS */}
            <button
              type="button"
              onClick={() => toggleCard("retornos")}
              className={`bg-white dark:bg-slate-800 border rounded-xl px-4 py-3 flex flex-col gap-1 text-left transition ${
                mostrarRetornos
                  ? "border-amber-400 shadow-sm"
                  : "border-slate-100 dark:border-slate-700 hover:border-amber-200 dark:hover:border-amber-400"
              }`}
            >
              <span className="text-xs text-slate-500 dark:text-slate-300">
                Retornos agendados
              </span>
              <span className="text-2xl font-semibold text-amber-600 leading-tight">
                05
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-300">
                Clique para ver detalhes
              </span>
            </button>
          </section>

          {/* DETALHES – CONSULTAS DE HOJE */}
          {mostrarConsultasHoje && (
            <section className="mt-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                    Consultas de hoje
                  </h2>
                  <p className="text-xs text-slate-400 dark:text-slate-300">
                    Nome, telefone, procedimento e detalhes do paciente.
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-300">
                  {consultasHoje.length} pacientes
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/40">
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Horário
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Paciente
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Telefone
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Procedimento
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Ação
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {consultasHoje.map((c) => (
                      <tr
                        key={`${c.hora}-${c.nome}`}
                        className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                      >
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {c.hora}
                        </td>
                        <td className="px-4 py-2 text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                          {c.nome}
                        </td>
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {c.telefone}
                        </td>
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {c.procedimento}
                        </td>
                        <td className="px-4 py-2 text-xs sm:text-sm">
                          <button
                            type="button"
                            onClick={() =>
                              abrirDetalhes({
                                nome: c.nome,
                                telefone: c.telefone,
                                horario: c.hora,
                                procedimento: c.procedimento,
                                statusConsulta: c.statusConsulta,
                                formaPagamento: c.formaPagamento,
                                statusPagamento: c.statusPagamento,
                                valor: c.valor,
                                detalhes: c.detalhes,
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-sky-500 text-sky-600 text-xs hover:bg-sky-50 dark:hover:bg-sky-900/30 transition"
                          >
                            <Info size={14} />
                            Ver detalhes
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* DETALHES – PACIENTES NOVOS */}
          {mostrarPacientesNovos && (
            <section className="mt-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                    Pacientes novos no mês
                  </h2>
                  <p className="text-xs text-slate-400 dark:text-slate-300">
                    Últimos cadastros e atalho rápido para contato via WhatsApp.
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-300">
                  {pacientesNovos.length} pacientes
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/40">
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Cadastro
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Paciente
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Telefone
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Origem
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        1ª consulta
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Ação
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pacientesNovos.map((p) => {
                      const numeroWhats = p.telefone
                        .replace(/[^\d]/g, "")
                        .replace(/^0+/, "");

                      return (
                        <tr
                          key={`${p.dataCadastro}-${p.nome}`}
                          className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                        >
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {p.dataCadastro}
                          </td>
                          <td className="px-4 py-2 text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                            {p.nome}
                          </td>
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {p.telefone}
                          </td>
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {p.origem}
                          </td>
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {p.primeiraConsulta}
                          </td>
                          <td className="px-4 py-2 text-xs sm:text-sm">
                            <a
                              href={`https://wa.me/55${numeroWhats}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center px-3 py-1 rounded-full border border-emerald-500 text-emerald-500 text-xs hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition"
                            >
                              Enviar WhatsApp
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* DETALHES – FALTAS NO MÊS */}
          {mostrarFaltasMes && (
            <section className="mt-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                    Faltas no mês
                  </h2>
                  <p className="text-xs text-slate-400 dark:text-slate-300">
                    Pacientes que não compareceram e situação de cada falta.
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-300">
                  {faltasMes.length} registros
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/40">
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Data
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Paciente
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Telefone
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Procedimento
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Motivo / Ação
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {faltasMes.map((f) => {
                      const temMotivo = f.motivo && f.motivo.trim() !== "";
                      const numeroWhats = f.telefone
                        .replace(/[^\d]/g, "")
                        .replace(/^0+/, "");

                      return (
                        <tr
                          key={`${f.data}-${f.nome}`}
                          className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                        >
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {f.data}
                          </td>
                          <td className="px-4 py-2 text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                            {f.nome}
                          </td>
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {f.telefone}
                          </td>
                          <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                            {f.procedimento}
                          </td>
                          <td className="px-4 py-2 text-xs sm:text-sm text-slate-600 dark:text-slate-200">
                            {temMotivo ? (
                              <span>{f.motivo}</span>
                            ) : (
                              <a
                                href={`https://wa.me/55${numeroWhats}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center px-3 py-1 rounded-full border border-emerald-500 text-emerald-500 text-xs hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition"
                              >
                                Enviar WhatsApp
                              </a>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* DETALHES – RETORNOS AGENDADOS */}
          {mostrarRetornos && (
            <section className="mt-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                    Retornos agendados
                  </h2>
                  <p className="text-xs text-slate-400 dark:text-slate-300">
                    Próximos retornos marcados e status de cada um.
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-300">
                  {retornos.length} registros
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/40">
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Data
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Hora
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Paciente
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Telefone
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Procedimento
                      </th>
                      <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {retornos.map((r) => (
                      <tr
                        key={`${r.data}-${r.hora}-${r.nome}`}
                        className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                      >
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {r.data}
                        </td>
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {r.hora}
                        </td>
                        <td className="px-4 py-2 text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                          {r.nome}
                        </td>
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {r.telefone}
                        </td>
                        <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                          {r.procedimento}
                        </td>
                        <td className="px-4 py-2 text-xs sm:text-sm">
                          <span
                            className={`inline-flex px-2 py-1 rounded-full text-[11px] font-medium ${
                              r.status === "Confirmado"
                                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300"
                                : r.status === "A confirmar"
                                ? "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                                : "bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300"
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* PRÓXIMOS PACIENTES */}
          <section className="mt-4 mb-4">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100 mb-1">
              Próximos pacientes
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-300">
              Detalhes dos próximos atendimentos agendados.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4">
              {proximosPacientes.map((p) => (
                <div
                  key={p.nome}
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-medium text-slate-800 dark:text-slate-100">
                      {p.nome}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-300">
                      Telefone:{" "}
                      <span className="font-medium">{p.telefone}</span>
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-300">
                      Horário:{" "}
                      <span className="font-medium">{p.horario}</span>
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-300">
                      Procedimento:{" "}
                      <span className="font-medium">{p.procedimento}</span>
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-200">
                      Status:{" "}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {p.statusConsulta}
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => abrirDetalhes(p)}
                    className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600 transition-all inline-flex items-center gap-1"
                  >
                    <Info size={16} />
                    Ver detalhes
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

                {/* MODAL FLUTUANTE (AGORA COMPONENTE) */}
              <DetalhesClientesAgendamento
              aberto={!!pacienteSelecionado}
              dados={pacienteSelecionado}
              onClose={fecharDetalhes}
            />

      </div>
    </MenuLateral>
  );
};

export default Dashboard;
