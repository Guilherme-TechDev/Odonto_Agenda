import React, { useMemo, useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import {
  MessageCircle,
  Mail,
  Calendar,
  UserPlus,
  FileText,
} from "lucide-react";

type Agendamento = {
  id: number;
  data: string;
  hora: string;
  procedimento: string;
  status: "Confirmado" | "A confirmar" | "Lembrete enviado";
  dentista: string;
  local: string;
  observacoes?: string;
};

type Paciente = {
  id: number;
  nome: string;
  telefone: string;
  ultimoAgendamento: string;
  chaveAgendamentos: string;
  email?: string;
};

// ------------------ MOCKS INICIAIS ------------------

const pacientesMock: Paciente[] = [
  {
    id: 1,
    nome: "Ana Carolina Mendes",
    telefone: "(64) 9 9234-1122",
    ultimoAgendamento: "25/11 - Limpeza + Profilaxia",
    chaveAgendamentos: "ana",
    email: "ana.mendes@example.com",
  },
  {
    id: 2,
    nome: "Bruno Almeida Silva",
    telefone: "(64) 9 8112-3344",
    ultimoAgendamento: "25/11 - Avaliação + Raio-X",
    chaveAgendamentos: "bruno",
    email: "bruno.almeida@example.com",
  },
];

const agendamentosPorPacienteInicial: Record<string, Agendamento[]> = {
  ana: [
    {
      id: 1,
      data: "25/11/2025",
      hora: "14:30",
      procedimento: "Limpeza + Profilaxia",
      status: "Confirmado",
      dentista: "Dra. Isabela Souza",
      local: "Consultório 02",
      observacoes: "Paciente relatou sensibilidade em molares superiores.",
    },
    {
      id: 2,
      data: "10/10/2025",
      hora: "15:00",
      procedimento: "Avaliação inicial",
      status: "Lembrete enviado",
      dentista: "Dra. Isabela Souza",
      local: "Consultório 01",
      observacoes: "Primeira consulta. Necessidade de radiografia panorâmica.",
    },
  ],
  bruno: [
    {
      id: 3,
      data: "25/11/2025",
      hora: "15:10",
      procedimento: "Avaliação + Raio-X",
      status: "A confirmar",
      dentista: "Dr. Rafael Lima",
      local: "Consultório 03",
      observacoes:
        "Paciente com dor aguda em dente 26. Agendar retorno após exame.",
    },
    {
      id: 4,
      data: "05/11/2025",
      hora: "16:00",
      procedimento: "Urgência - dor intensa",
      status: "Confirmado",
      dentista: "Dr. Rafael Lima",
      local: "Consultório 01",
      observacoes: "Atendido em caráter de urgência, canal iniciado.",
    },
  ],
};

// ------------------ COMPONENTE ------------------

const Pacientes: React.FC = () => {
  const [pacientes, setPacientes] = useState<Paciente[]>(pacientesMock);

  const [agendamentosMapa] = useState<Record<string, Agendamento[]>>(
    agendamentosPorPacienteInicial
  );

  const [pacienteSelecionado, setPacienteSelecionado] = useState<Paciente | null>(
    null
  );
  const [mostrarPainel, setMostrarPainel] = useState(false);
  const [agendamentoAbertoId, setAgendamentoAbertoId] = useState<number | null>(
    null
  );

  // Filtro / busca
  const [buscaNome, setBuscaNome] = useState("");
  const [buscaTelefone, setBuscaTelefone] = useState("");

  // Modal Novo Paciente
  const [mostrarNovoPaciente, setMostrarNovoPaciente] = useState(false);
  const [novoNome, setNovoNome] = useState("");
  const [novoTelefone, setNovoTelefone] = useState("");
  const [novoEmail, setNovoEmail] = useState("");
  const [novoNascimento, setNovoNascimento] = useState("");
  const [novaObservacao, setNovaObservacao] = useState("");

  const pacientesFiltrados = useMemo(() => {
    return pacientes.filter((p) => {
      const nomeOk = p.nome
        .toLowerCase()
        .includes(buscaNome.trim().toLowerCase());
      const telOk = p.telefone
        .replace(/[^\d]/g, "")
        .includes(buscaTelefone.replace(/[^\d]/g, ""));
      return nomeOk && telOk;
    });
  }, [pacientes, buscaNome, buscaTelefone]);

  const agendamentosPacienteAtual: Agendamento[] = useMemo(() => {
    if (!pacienteSelecionado) return [];
    return (
      agendamentosMapa[pacienteSelecionado.chaveAgendamentos] ?? []
    );
  }, [pacienteSelecionado, agendamentosMapa]);

  const abrirAgendamentos = (paciente: Paciente) => {
    setPacienteSelecionado(paciente);
    setAgendamentoAbertoId(null);
    setMostrarPainel(true);
  };

  const fecharPainel = () => {
    setMostrarPainel(false);
    setTimeout(() => {
      setPacienteSelecionado(null);
      setAgendamentoAbertoId(null);
    }, 200);
  };

  const toggleDetalhesAgendamento = (id: number) => {
    setAgendamentoAbertoId((atual) => (atual === id ? null : id));
  };

  const getBadgeClasses = (status: Agendamento["status"]) => {
    switch (status) {
      case "Confirmado":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300";
      case "A confirmar":
        return "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300";
      case "Lembrete enviado":
      default:
        return "bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300";
    }
  };

  // --------- NOVO PACIENTE ----------

  const abrirNovoPaciente = () => {
    setNovoNome("");
    setNovoTelefone("");
    setNovoEmail("");
    setNovoNascimento("");
    setNovaObservacao("");
    setMostrarNovoPaciente(true);
  };

  const fecharNovoPaciente = () => {
    setMostrarNovoPaciente(false);
  };

  const handleSubmitNovoPaciente = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!novoNome.trim() || !novoTelefone.trim()) {
      alert("Preencha pelo menos nome e telefone/WhatsApp do paciente.");
      return;
    }

    const novaChave = `p${Date.now()}`;
    const novo: Paciente = {
      id: Date.now(),
      nome: novoNome.trim(),
      telefone: novoTelefone.trim(),
      ultimoAgendamento: "Sem agendamentos",
      chaveAgendamentos: novaChave,
      email: novoEmail.trim() || undefined,
    };

    setPacientes((prev) => [...prev, novo]);

    // (Opcional) aqui poderiam ser inicializados agendamentos vazios no mapa

    setMostrarNovoPaciente(false);
  };

  // -------------------------------------

  return (
    <MenuLateral>
      <div className="w-full h-full bg-slate-50 dark:bg-slate-900 transition-colors">
        <div className="w-full px-6 pb-8 pt-4">
          {/* TÍTULO */}
          <header className="mt-2 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Pacientes
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
                Gerencie seus pacientes e visualize o histórico de agendamentos.
              </p>
            </div>

            <button
              type="button"
              onClick={abrirNovoPaciente}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 transition-all"
            >
              <UserPlus size={18} />
              Novo paciente
            </button>
          </header>

          {/* FILTRO / BUSCA */}
          <section className="mt-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100 mb-3">
              Buscar paciente
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Nome do paciente"
                value={buscaNome}
                onChange={(e) => setBuscaNome(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
              />
              <input
                type="text"
                placeholder="Telefone / WhatsApp"
                value={buscaTelefone}
                onChange={(e) => setBuscaTelefone(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="button"
                className="px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-medium hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 transition-all"
              >
                Pesquisar
              </button>
            </div>
          </section>

          {/* LISTA DE PACIENTES */}
          <section className="mt-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                  Pacientes cadastrados
                </h2>
                <p className="text-xs text-slate-400 dark:text-slate-300">
                  Clique em &quot;Ver agendamentos&quot; para consultar o
                  histórico.
                </p>
              </div>
              <span className="text-xs text-slate-400 dark:text-slate-300">
                {pacientesFiltrados.length} paciente
                {pacientesFiltrados.length !== 1 && "s"}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/40">
                    <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                      Nome
                    </th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                      Telefone
                    </th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                      Último agendamento
                    </th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pacientesFiltrados.map((p) => (
                    <tr
                      key={p.id}
                      className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                    >
                      <td className="px-4 py-2 text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                        {p.nome}
                      </td>
                      <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                        {p.telefone}
                      </td>
                      <td className="px-4 py-2 text-slate-600 dark:text-slate-200 text-xs sm:text-sm">
                        {p.ultimoAgendamento}
                      </td>
                      <td className="px-4 py-2 text-xs sm:text-sm">
                        <button
                          type="button"
                          onClick={() => abrirAgendamentos(p)}
                          className="px-3 py-1 rounded-full border border-sky-500 text-sky-500 text-[11px] hover:bg-sky-50 dark:hover:bg-sky-900/30 transition"
                        >
                          Ver agendamentos
                        </button>
                      </td>
                    </tr>
                  ))}

                  {pacientesFiltrados.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-4 text-center text-xs text-slate-400 dark:text-slate-500"
                      >
                        Nenhum paciente encontrado com os filtros informados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      {/* PAINEL SOBREPOSTO DE AGENDAMENTOS */}
      {mostrarPainel && pacienteSelecionado && (
        <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/40 backdrop-blur-sm">
          <div className="mt-16 w-full max-w-3xl mx-4 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* Cabeçalho do painel */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Agendamentos de {pacienteSelecionado.nome}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  Clique em um agendamento para visualizar os detalhes abaixo.
                </p>
              </div>
              <button
                type="button"
                onClick={fecharPainel}
                className="
                  text-xs px-3 py-1 rounded-full
                  bg-red-600 text-white
                  hover:bg-red-700
                  dark:bg-red-500 dark:hover:bg-red-600
                  transition
                "
              >
                Fechar
              </button>
            </div>

            {/* Lista de agendamentos */}
            <div className="max-h-[400px] overflow-y-auto">
              {agendamentosPacienteAtual.length === 0 ? (
                <div className="px-5 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  Nenhum agendamento encontrado para este paciente.
                </div>
              ) : (
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/40">
                      <th className="text-left px-5 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Data
                      </th>
                      <th className="text-left px-5 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Hora
                      </th>
                      <th className="text-left px-5 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Procedimento
                      </th>
                      <th className="text-left px-5 py-2 text-xs font-medium text-slate-500 dark:text-slate-300">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {agendamentosPacienteAtual.map((ag) => (
                      <React.Fragment key={ag.id}>
                        {/* Linha "resumo" clicável */}
                        <tr
                          className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/40 cursor-pointer"
                          onClick={() => toggleDetalhesAgendamento(ag.id)}
                        >
                          <td className="px-5 py-2 text-slate-700 dark:text-slate-100 text-xs sm:text-sm">
                            {ag.data}
                          </td>
                          <td className="px-5 py-2 text-slate-700 dark:text-slate-100 text-xs sm:text-sm">
                            {ag.hora}
                          </td>
                          <td className="px-5 py-2 text-slate-700 dark:text-slate-100 text-xs sm:text-sm">
                            {ag.procedimento}
                          </td>
                          <td className="px-5 py-2 text-xs sm:text-sm">
                            <span
                              className={`inline-flex px-2 py-1 rounded-full text-[11px] font-medium ${getBadgeClasses(
                                ag.status
                              )}`}
                            >
                              {ag.status}
                            </span>
                          </td>
                        </tr>

                        {/* Linha de detalhes expandida */}
                        {agendamentoAbertoId === ag.id && (
                          <tr className="border-t border-slate-100 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40">
                            <td
                              colSpan={4}
                              className="px-5 py-3 text-xs sm:text-sm text-slate-700 dark:text-slate-100"
                            >
                              <div className="flex flex-col gap-1">
                                <p>
                                  <span className="font-semibold">Dentista: </span>
                                  {ag.dentista}
                                </p>
                                <p>
                                  <span className="font-semibold">Local: </span>
                                  {ag.local}
                                </p>
                                {ag.observacoes && (
                                  <p>
                                    <span className="font-semibold">
                                      Observações:{" "}
                                    </span>
                                    {ag.observacoes}
                                  </p>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL NOVO PACIENTE */}
      {mostrarNovoPaciente && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-sm">
          <div className="mt-16 w-full max-w-xl mx-4 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* Cabeçalho */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                  <UserPlus size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Novo paciente
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300">
                    Cadastre rapidamente os dados básicos do paciente.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={fecharNovoPaciente}
                className="
                  text-xs px-3 py-1 rounded-full
                  bg-red-600 text-white
                  hover:bg-red-700
                  dark:bg-red-500 dark:hover:bg-red-600
                  transition
                "
              >
                Fechar
              </button>
            </div>

            {/* Formulário */}
            <form
              onSubmit={handleSubmitNovoPaciente}
              className="px-5 py-4 space-y-4"
            >
              {/* Nome */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  Nome completo *
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-500/10 text-slate-600 dark:bg-slate-700/40 dark:text-slate-100">
                    <FileText size={18} />
                  </div>
                  <input
                    type="text"
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                    placeholder="Ex.: Ana Carolina Mendes"
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Telefone / WhatsApp */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  Telefone / WhatsApp *
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                    <MessageCircle size={18} />
                  </div>
                  <input
                    type="text"
                    value={novoTelefone}
                    onChange={(e) => setNovoTelefone(e.target.value)}
                    placeholder="(64) 9 9999-9999"
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Utilize o número principal de contato do paciente (WhatsApp).
                </p>
              </div>

              {/* Email e Data de nascimento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
                    E-mail (opcional)
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-500">
                      <Mail size={18} />
                    </div>
                    <input
                      type="email"
                      value={novoEmail}
                      onChange={(e) => setNovoEmail(e.target.value)}
                      placeholder="email@paciente.com"
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
                    Data de nascimento (opcional)
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                      <Calendar size={18} />
                    </div>
                    <input
                      type="date"
                      value={novoNascimento}
                      onChange={(e) => setNovoNascimento(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Observações */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  Observações iniciais (opcional)
                </label>
                <textarea
                  value={novaObservacao}
                  onChange={(e) => setNovaObservacao(e.target.value)}
                  rows={3}
                  placeholder="Ex.: Medicações em uso, alergias, observações importantes..."
                  className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              {/* Rodapé do modal */}
              <div className="mt-3 flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={fecharNovoPaciente}
                  className="px-4 py-2 rounded-lg text-xs sm:text-sm bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs sm:text-sm bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 transition"
                >
                  Salvar paciente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MenuLateral>
  );
};

export default Pacientes;
