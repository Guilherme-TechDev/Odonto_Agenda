import React, { useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Headphones, CheckCircle2, Info } from "lucide-react";

const Atendentes: React.FC = () => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpfRg, setCpfRg] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [endereco, setEndereco] = useState("");
  const [dataAdmissao, setDataAdmissao] = useState("");
  const [cargo, setCargo] = useState("");
  const [nivelAcesso, setNivelAcesso] = useState("");
  const [login, setLogin] = useState("");
  const [turno, setTurno] = useState<"manha" | "tarde" | "integral" | "">("");
  const [ativo, setAtivo] = useState(true);
  const [salvo, setSalvo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // depois entra o POST para API
    console.log({
      nome,
      email,
      telefone,
      cpfRg,
      dataNascimento,
      endereco,
      dataAdmissao,
      cargo,
      nivelAcesso,
      login,
      turno,
      ativo,
    });

    setSalvo(true);
    setTimeout(() => setSalvo(false), 2500);
  };

  const limparFormulario = () => {
    setNome("");
    setEmail("");
    setTelefone("");
    setCpfRg("");
    setDataNascimento("");
    setEndereco("");
    setDataAdmissao("");
    setCargo("");
    setNivelAcesso("");
    setLogin("");
    setTurno("");
    setAtivo(true);
  };

  return (
    <MenuLateral>
      <>
        <main className="flex-1 flex flex-col gap-6 p-6 bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
          {/* TOPO */}
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Cadastro de Atendentes
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Inclua ou atualize os atendentes responsáveis pelo contato com o paciente.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Headphones size={18} />
              <span>Área da gerência</span>
            </div>
          </header>

          {/* ALERTA DE SUCESSO */}
          {salvo && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 px-4 py-3 text-sm flex items-center gap-2 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200">
              <CheckCircle2 size={18} />
              <span>Atendente salvo com sucesso (mock). Depois conectamos à API.</span>
            </div>
          )}

          {/* FORM + PAINEL EXPLICATIVO */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 max-w-6xl dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* FORMULÁRIO */}
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                 focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        CPF / RG
                      </label>
                      <input
                        type="text"
                        value={cpfRg}
                        onChange={(e) => setCpfRg(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Data de nascimento
                      </label>
                      <input
                        type="date"
                        value={dataNascimento}
                        onChange={(e) => setDataNascimento(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      Endereço completo
                    </label>
                    <input
                      type="text"
                      value={endereco}
                      onChange={(e) => setEndereco(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                 focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      placeholder="Rua, número, bairro, cidade, UF, CEP"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Telefone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="(64) 9 9999-9999"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        E-mail profissional
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="atendente@clinica.com.br"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Data de admissão
                      </label>
                      <input
                        type="date"
                        value={dataAdmissao}
                        onChange={(e) => setDataAdmissao(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Cargo / Função
                      </label>
                      <input
                        type="text"
                        value={cargo}
                        onChange={(e) => setCargo(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Ex.: Atendente, Recepcionista..."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Nível de acesso / Permissões
                      </label>
                      <input
                        type="text"
                        value={nivelAcesso}
                        onChange={(e) => setNivelAcesso(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Ex.: apenas agenda, agenda + financeiro..."
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Usuário / Login
                      </label>
                      <input
                        type="text"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="ex.: maria.oliveira"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Turno de trabalho
                      </label>
                      <select
                        value={turno}
                        onChange={(e) =>
                          setTurno(e.target.value as "manha" | "tarde" | "integral" | "")
                        }
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      >
                        <option value="">Selecione...</option>
                        <option value="manha">Manhã</option>
                        <option value="tarde">Tarde</option>
                        <option value="integral">Integral</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-3 mt-5 md:mt-7">
                      <input
                        id="ativo"
                        type="checkbox"
                        checked={ativo}
                        onChange={(e) => setAtivo(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 dark:border-slate-600 dark:bg-slate-900"
                      />
                      <label
                        htmlFor="ativo"
                        className="text-xs text-slate-600 dark:text-slate-300"
                      >
                        Atendente ativa para receber ligações e mensagens
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={limparFormulario}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-sm text-slate-700 
                               hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Limpar
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-sky-600 text-sm font-medium text-white 
                               hover:bg-sky-700 transition"
                  >
                    Salvar atendente
                  </button>
                </div>
              </form>

              {/* PAINEL EXPLICATIVO */}
              <aside className="border border-slate-200 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <Info size={16} className="text-sky-600" />
                  <h2 className="text-sm font-semibold">
                    Por que esses dados são importantes?
                  </h2>
                </div>

                <ul className="space-y-2">
                  <li>
                    <strong>Nome completo:</strong> essencial para identificação e comunicação
                    formal.
                  </li>
                  <li>
                    <strong>CPF/RG:</strong> necessário para conformidade legal, registro de
                    funcionários e segurança.
                  </li>
                  <li>
                    <strong>Data de nascimento:</strong> importante para fins de registro e, em
                    alguns casos, para políticas internas.
                  </li>
                  <li>
                    <strong>Endereço completo:</strong> usado em contratos, documentos oficiais e
                    comunicação física, se necessário.
                  </li>
                  <li>
                    <strong>Telefone:</strong> facilita contato rápido e emergencial.
                  </li>
                  <li>
                    <strong>E-mail profissional:</strong> base para comunicação no sistema,
                    redefinição de senha e notificações. Muitas vezes também é usado como login.
                  </li>
                  <li>
                    <strong>Data de admissão:</strong> informação contratual chave para histórico do
                    colaborador.
                  </li>
                  <li>
                    <strong>Cargo/Função:</strong> define as responsabilidades da atendente e o seu
                    papel na equipe.
                  </li>
                  <li>
                    <strong>Nível de acesso / Permissões:</strong> crucial para segurança do
                    sistema, determinando o que a atendente pode ou não fazer (acessar prontuários,
                    emitir documentos, reabrir atendimentos etc.).
                  </li>
                  <li>
                    <strong>Usuário / Login:</strong> identificador único para acesso ao sistema,
                    garantindo rastreabilidade das ações realizadas.
                  </li>
                </ul>
              </aside>
            </div>
          </section>
        </main>
      </>
    </MenuLateral>
  );
};

export default Atendentes;
