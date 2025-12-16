import React, { useState, useMemo, useEffect } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Search, User, ClipboardList, Pill, Wallet, X } from "lucide-react";

// 🔹 Importa as páginas / conteúdos clínicos
import Receitas from "./Receitas";
import Orcamentos from "./Orcamentos";
import { ProntuarioContent } from "./Prontuario"; // precisa existir esse export

interface Paciente {
  id: number;
  nome: string;
  telefone: string;
  cpf: string;
}

const pacientesMock: Paciente[] = [
  { id: 1, nome: "Ana Paula Santos", telefone: "(64) 99234-1122", cpf: "123.456.789-00" },
  { id: 2, nome: "Marcos Silva", telefone: "(64) 98122-3344", cpf: "987.654.321-00" },
  { id: 3, nome: "Juliana Monteiro", telefone: "(64) 99887-6655", cpf: "111.222.333-44" },
];

type SessaoClinica = "prontuario" | "receitas" | "orcamentos" | null;

const PacientesPesq: React.FC = () => {
  const [busca, setBusca] = useState("");
  const [pacienteSelecionado, setPacienteSelecionado] = useState<Paciente | null>(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [sessaoClinica, setSessaoClinica] = useState<SessaoClinica>(null);

  const [saudacao, setSaudacao] = useState("");
  const [fraseMotivacional, setFraseMotivacional] = useState("");

  const isSearching = busca.trim().length >= 3;

  // Saudação + frase
  useEffect(() => {
    const agora = new Date();
    const hora = agora.getHours();

    let texto = "";
    if (hora < 12) texto = "Bom dia";
    else if (hora < 18) texto = "Boa tarde";
    else texto = "Boa noite";

    setSaudacao(texto);

    const frases = [
      "Encontre o paciente certo, no momento certo.",
      "Organização clínica começa pelos pacientes.",
      "Cada paciente é uma história de cuidado.",
      "Um bom diagnóstico começa com uma boa busca.",
    ];
    const aleatoria = frases[Math.floor(Math.random() * frases.length)];
    setFraseMotivacional(aleatoria);
  }, []);

  const filtrados = useMemo(() => {
    if (!isSearching) return [];
    return pacientesMock.filter(
      (p) =>
        p.nome.toLowerCase().includes(busca.toLowerCase()) ||
        p.cpf.replace(/\D/g, "").includes(busca.replace(/\D/g, "")) ||
        p.telefone.includes(busca)
    );
  }, [busca, isSearching]);

  const abrirModalPaciente = (paciente: Paciente) => {
    setPacienteSelecionado(paciente);
    setSessaoClinica(null); // começa só com as 3 opções
    setModalAberto(true);
  };

  const fecharModal = () => {
    setModalAberto(false);
    setPacienteSelecionado(null);
    setSessaoClinica(null);
  };

  const abrirProntuario = () => {
    if (!pacienteSelecionado) return;
    setSessaoClinica("prontuario");
  };

  const abrirReceitas = () => {
    if (!pacienteSelecionado) return;
    setSessaoClinica("receitas");
  };

  const abrirOrcamentos = () => {
    if (!pacienteSelecionado) return;
    setSessaoClinica("orcamentos");
  };

  return (
    <MenuLateral>
      <>
        {/* CONTEÚDO PRINCIPAL */}
        <main className="flex-1 flex flex-col gap-4 p-6 bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
          {/* TOPO */}
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Pacientes</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Busque um paciente para acessar prontuário, receitas e orçamentos.
              </p>
            </div>

            <div className="text-right text-sm">
              <p className="font-medium">
                {saudacao},{" "}
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  doutor(a)
                </span>
              </p>
              <p className="text-slate-500 dark:text-slate-400 max-w-xs">
                {fraseMotivacional}
              </p>
            </div>
          </header>

          {/* CARD DE BUSCA + LISTA */}
          <section className="flex-1">
            <div className="h-full rounded-2xl border border-slate-200 bg-white shadow-sm 
                            dark:border-slate-800 dark:bg-slate-900/70 p-4 flex flex-col">
              {/* Input de busca */}
              <div className="mb-4 flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-300 
                              px-3 py-2 dark:bg-slate-900 dark:border-slate-800">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  className="bg-transparent text-slate-900 dark:text-slate-200 w-full outline-none text-sm"
                  placeholder="Digite o nome ou CPF do paciente (mínimo 3 caracteres)..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              {/* Lista / mensagens */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar text-sm">
                {!isSearching && (
                  <p className="text-center text-slate-500 dark:text-slate-500 mt-4">
                    Comece digitando para localizar um paciente.
                  </p>
                )}

                {isSearching && filtrados.length === 0 && (
                  <p className="text-center text-slate-500 dark:text-slate-500 mt-4">
                    Nenhum paciente encontrado para essa busca.
                  </p>
                )}

                {isSearching &&
                  filtrados.map((pac) => (
                    <button
                      key={pac.id}
                      onClick={() => abrirModalPaciente(pac)}
                      className="w-full text-left p-3 rounded-xl border border-slate-200 bg-slate-50
                                 hover:bg-slate-100 transition flex items-center gap-3
                                 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
                    >
                      <div className="bg-emerald-600 text-white p-2 rounded-full">
                        <User size={20} />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm md:text-base">{pac.nome}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Telefone: {pac.telefone}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          CPF: {pac.cpf}
                        </p>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </section>
        </main>

        {/* MODAL – ACESSO RÁPIDO + CONTEÚDO CLÍNICO */}
        {modalAberto && pacienteSelecionado && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-6xl mx-4 p-6 relative
                            dark:bg-slate-950 dark:border-slate-800 flex flex-col max-h-[90vh]">
              {/* Fechar */}
              <button
                onClick={fecharModal}
                className="absolute top-3 right-3 p-1 rounded-full hover:bg-slate-100 
                           text-red-500 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>

              {/* Cabeçalho do modal */}
              <div className="mb-4">
                <h2 className="text-lg font-semibold">
                  Acesso rápido às informações clínicas
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Paciente selecionado:{" "}
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {pacienteSelecionado.nome}
                  </span>
                </p>
              </div>

              {/* Se nenhuma sessão foi escolhida ainda, mostra os 3 cards de opção */}
              {!sessaoClinica && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                  {/* Prontuário */}
                  <button
                    onClick={abrirProntuario}
                    className="text-left rounded-2xl border border-cyan-200 bg-slate-50 hover:bg-slate-100 
                               transition p-4 flex flex-col gap-2
                               dark:border-cyan-700 dark:bg-slate-900 dark:hover:bg-slate-900"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center bg-cyan-600">
                        <ClipboardList size={18} className="text-white" />
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-slate-50 text-sm">
                        Prontuário
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      Abrir histórico clínico completo do paciente.
                    </p>
                  </button>

                  {/* Receitas */}
                  <button
                    onClick={abrirReceitas}
                    className="text-left rounded-2xl border border-emerald-200 bg-slate-50 hover:bg-slate-100 
                               transition p-4 flex flex-col gap-2
                               dark:border-emerald-700 dark:bg-slate-900 dark:hover:bg-slate-900"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center bg-emerald-600">
                        <Pill size={18} className="text-white" />
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-slate-50 text-sm">
                        Receitas
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      Visualizar todas as receitas emitidas em PDF.
                    </p>
                  </button>

                  {/* Orçamentos */}
                  <button
                    onClick={abrirOrcamentos}
                    className="text-left rounded-2xl border border-amber-200 bg-slate-50 hover:bg-slate-100 
                               transition p-4 flex flex-col gap-2
                               dark:border-amber-700 dark:bg-slate-900 dark:hover:bg-slate-900"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center bg-amber-600">
                        <Wallet size={18} className="text-white" />
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-slate-50 text-sm">
                        Orçamentos
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      Acompanhar os orçamentos aprovados, pendentes e recusados.
                    </p>
                  </button>
                </div>
              )}

              {/* CONTEÚDO CLÍNICO REUTILIZANDO AS PÁGINAS EXISTENTES */}
              {sessaoClinica && (
                <div className="flex-1 mt-1 rounded-2xl border border-slate-200 bg-white overflow-hidden 
                                dark:border-slate-800 dark:bg-slate-900">
                  <div className="h-full overflow-auto custom-scrollbar p-4">
                    {sessaoClinica === "prontuario" && (
                      <ProntuarioContent /* pacienteId={pacienteSelecionado.id} */ />
                    )}

                    {sessaoClinica === "receitas" && (
                      <Receitas
                        pacienteId={pacienteSelecionado.id}
                        nomePaciente={pacienteSelecionado.nome}
                      />
                    )}

                   {sessaoClinica === "orcamentos" && pacienteSelecionado && (
                        <Orcamentos
                            pacienteId={pacienteSelecionado.id}
                            nomePaciente={pacienteSelecionado.nome}
                        />
                        )}

                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </>
    </MenuLateral>
  );
};

export default PacientesPesq;
