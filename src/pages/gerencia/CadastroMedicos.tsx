import React, { useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Stethoscope, CheckCircle2, Info } from "lucide-react";

const CadastroMedicos: React.FC = () => {
  const [nome, setNome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [cpf, setCpf] = useState("");
  const [pis, setPis] = useState("");
  const [cro, setCro] = useState("");
  const [estadoCro, setEstadoCro] = useState("");
  const [rqe, setRqe] = useState("");
  const [cnes, setCnes] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [subespecialidade, setSubespecialidade] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [disponibilidade, setDisponibilidade] = useState("");
  const [nivelAcesso, setNivelAcesso] = useState("");
  const [certificadoDigital, setCertificadoDigital] = useState("");
  const [ativo, setAtivo] = useState(true);
  const [salvo, setSalvo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // aqui depois entra o POST para API
    console.log({
      nome,
      dataNascimento,
      cpf,
      pis,
      cro,
      estadoCro,
      rqe,
      cnes,
      especialidade,
      subespecialidade,
      email,
      telefone,
      endereco,
      disponibilidade,
      nivelAcesso,
      certificadoDigital,
      ativo,
    });
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2500);
  };

  const limpar = () => {
    setNome("");
    setDataNascimento("");
    setCpf("");
    setPis("");
    setCro("");
    setEstadoCro("");
    setRqe("");
    setCnes("");
    setEspecialidade("");
    setSubespecialidade("");
    setEmail("");
    setTelefone("");
    setEndereco("");
    setDisponibilidade("");
    setNivelAcesso("");
    setCertificadoDigital("");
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
                Cadastro de Médicos
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Inclua ou atualize os profissionais que atendem na clínica.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Stethoscope size={18} />
              <span>Área da gerência</span>
            </div>
          </header>

          {/* ALERTA DE SUCESSO */}
          {salvo && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 px-4 py-3 text-sm flex items-center gap-2 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200">
              <CheckCircle2 size={18} />
              <span>Médico salvo com sucesso (mock). Depois conectamos à API.</span>
            </div>
          )}

          {/* FORM + PAINEL EXPLICATIVO */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 max-w-6xl dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* FORMULÁRIO */}
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-1 gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        CPF
                      </label>
                      <input
                        type="text"
                        value={cpf}
                        onChange={(e) => setCpf(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        PIS / PASEP
                      </label>
                      <input
                        type="text"
                        value={pis}
                        onChange={(e) => setPis(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        CNES (se aplicável)
                      </label>
                      <input
                        type="text"
                        value={cnes}
                        onChange={(e) => setCnes(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        CRM / CRO
                      </label>
                      <input
                        type="text"
                        value={cro}
                        onChange={(e) => setCro(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Ex.: 12345"
                        required
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        UF do CRM/CRO
                      </label>
                      <input
                        type="text"
                        value={estadoCro}
                        onChange={(e) => setEstadoCro(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="GO, SP..."
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        RQE (se houver)
                      </label>
                      <input
                        type="text"
                        value={rqe}
                        onChange={(e) => setRqe(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Registro de Qualificação de Especialista"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      Endereço do consultório / clínica principal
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
                        Telefone(s) de contato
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
                        placeholder="medico@clinica.com.br"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Especialidade principal
                      </label>
                      <input
                        type="text"
                        value={especialidade}
                        onChange={(e) => setEspecialidade(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Ex.: Ortodontia, Endodontia..."
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Subespecialidade (opcional)
                      </label>
                      <input
                        type="text"
                        value={subespecialidade}
                        onChange={(e) => setSubespecialidade(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      Disponibilidade de horários / dias de trabalho
                    </label>
                    <textarea
                      value={disponibilidade}
                      onChange={(e) => setDisponibilidade(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none min-h-[70px]
                                 focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      placeholder="Ex.: Segunda a sexta, 8h às 12h e 14h às 18h"
                    />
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
                        placeholder="Ex.: acesso completo ao prontuário, emissão de laudos..."
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Certificado digital (ICP-Brasil)
                      </label>
                      <input
                        type="text"
                        value={certificadoDigital}
                        onChange={(e) => setCertificadoDigital(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none
                                   focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                        placeholder="Identificador ou observações sobre o certificado"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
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
                      Médico ativo para receber agendamentos
                    </label>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={limpar}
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
                    Salvar médico
                  </button>
                </div>
              </form>

              {/* PAINEL EXPLICATIVO */}
              <aside className="border border-slate-200 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <Info size={16} className="text-sky-600" />
                  <h2 className="text-sm font-semibold">
                    Dados essenciais para cadastro do médico
                  </h2>
                </div>

                <ul className="space-y-2">
                  <li>
                    <strong>Nome completo e data de nascimento:</strong> usados para
                    identificação formal, contratos e documentos oficiais.
                  </li>
                  <li>
                    <strong>CPF e PIS/PASEP:</strong> fundamentais para vínculo trabalhista,
                    questões fiscais e registro do profissional.
                  </li>
                  <li>
                    <strong>CRM/CRO e UF:</strong> obrigatórios para comprovar habilitação do
                    médico e sua região de atuação.
                  </li>
                  <li>
                    <strong>RQE:</strong> registra a qualificação de especialista, importante para
                    documentos, laudos e direcionamento correto dos pacientes.
                  </li>
                  <li>
                    <strong>CNES:</strong> necessário quando o médico atua em estabelecimentos
                    credenciados, facilitando relacionamento com operadoras de saúde.
                  </li>
                  <li>
                    <strong>Telefone(s) e e-mail profissional:</strong> canais oficiais para
                    contato, envio de documentos e notificações do sistema.
                  </li>
                  <li>
                    <strong>Endereço do consultório:</strong> usado em receituários, atestados e
                    relatórios que exigem identificação do local de atendimento.
                  </li>
                  <li>
                    <strong>Especialidade e subespecialidade:</strong> essenciais para organizar a
                    agenda, filas de espera e encaminhamento correto dos casos.
                  </li>
                  <li>
                    <strong>Disponibilidade de horários:</strong> base para configuração das
                    agendas e encaixes, evitando conflitos.
                  </li>
                  <li>
                    <strong>Nível de acesso ao sistema:</strong> garante que apenas o médico
                    responsável tenha permissão para assinar, editar ou visualizar determinados
                    prontuários.
                  </li>
                  <li>
                    <strong>Certificado digital ICP-Brasil:</strong> requisito para prontuários
                    eletrônicos com validade jurídica, garantindo autenticidade e integridade dos
                    documentos assinados.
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

export default CadastroMedicos;
