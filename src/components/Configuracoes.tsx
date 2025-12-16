// src/components/Configuracoes.tsx
import React, { useEffect, useState } from "react";
import MenuLateral from "./menuLateral/MenuLateral"; // ⬅️ caminho ajustado

type Tema = "light" | "dark";
type FonteTamanho = "pequena" | "padrao" | "grande";
type CorDestaque = "azul" | "verde" | "rosa";

const Configuracoes: React.FC = () => {
  // ---------------- ESTADOS DE PREFERÊNCIAS ----------------
  const [temaAutomatico, setTemaAutomatico] = useState<boolean>(false);
  const [corDestaque, setCorDestaque] = useState<CorDestaque>("azul");
  const [tamanhoFonte, setTamanhoFonte] = useState<FonteTamanho>("padrao");
  const [animacoesAtivas, setAnimacoesAtivas] = useState<boolean>(true);

  // ---------------- ESTADOS DE SENHA ----------------
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mensagemSenha, setMensagemSenha] = useState<{
    tipo: "sucesso" | "erro" | null;
    texto: string;
  }>({ tipo: null, texto: "" });

  // ---------------- DADOS "SOBRE" ----------------
  const [versaoSistema] = useState("1.0.0");
  const [hardwareInfo, setHardwareInfo] = useState<string>("");

  // ---------------- CARREGAR CONFIGS ----------------
  useEffect(() => {
    if (typeof window === "undefined") return;

    const auto = localStorage.getItem("cfg_tema_automatico");
    const accent = localStorage.getItem("cfg_cor_destaque") as CorDestaque | null;
    const fontSize = localStorage.getItem("cfg_tamanho_fonte") as
      | FonteTamanho
      | null;
    const anim = localStorage.getItem("cfg_animacoes");

    if (auto !== null) setTemaAutomatico(auto === "true");
    if (accent) setCorDestaque(accent);
    if (fontSize) setTamanhoFonte(fontSize);
    if (anim !== null) setAnimacoesAtivas(anim === "true");

    setHardwareInfo(window.navigator.userAgent);
  }, []);

  // ---------------- APLICAR CONFIGS GLOBAIS ----------------
  useEffect(() => {
    if (temaAutomatico) {
      const agora = new Date();
      const hora = agora.getHours();
      const tema: Tema = hora >= 18 || hora < 6 ? "dark" : "light";

      const root = document.documentElement;
      if (tema === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
      localStorage.setItem("tema", tema);
    }
    localStorage.setItem("cfg_tema_automatico", String(temaAutomatico));
  }, [temaAutomatico]);

  useEffect(() => {
    const root = document.documentElement;

    const mapaCores: Record<CorDestaque, string> = {
      azul: "#0ea5e9",
      verde: "#10b981",
      rosa: "#ec4899",
    };

    root.style.setProperty("--accent-color", mapaCores[corDestaque]);
    localStorage.setItem("cfg_cor_destaque", corDestaque);
  }, [corDestaque]);

  useEffect(() => {
    const root = document.documentElement;

    const escala =
      tamanhoFonte === "pequena" ? "0.94" : tamanhoFonte === "grande" ? "1.06" : "1";

    root.style.setProperty("--ui-font-scale", escala);
    localStorage.setItem("cfg_tamanho_fonte", tamanhoFonte);
  }, [tamanhoFonte]);

  useEffect(() => {
    const root = document.documentElement;

    if (!animacoesAtivas) {
      root.classList.add("no-animations");
    } else {
      root.classList.remove("no-animations");
    }
    localStorage.setItem("cfg_animacoes", String(animacoesAtivas));
  }, [animacoesAtivas]);

  // ---------------- ALTERAÇÃO DE SENHA (mock) ----------------
  const handleAlterarSenha = (e: React.FormEvent) => {
    e.preventDefault();
    setMensagemSenha({ tipo: null, texto: "" });

    if (!senhaAtual || !novaSenha || !confirmarSenha) {
      setMensagemSenha({
        tipo: "erro",
        texto: "Preencha todos os campos de senha.",
      });
      return;
    }

    if (novaSenha.length < 6) {
      setMensagemSenha({
        tipo: "erro",
        texto: "A nova senha deve ter pelo menos 6 caracteres.",
      });
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setMensagemSenha({
        tipo: "erro",
        texto: "A confirmação da senha não confere.",
      });
      return;
    }

    console.log("Alterar senha:", { senhaAtual, novaSenha });

    setMensagemSenha({
      tipo: "sucesso",
      texto: "Senha atualizada com sucesso (exemplo, sem backend ainda).",
    });

    setSenhaAtual("");
    setNovaSenha("");
    setConfirmarSenha("");
  };

  // ---------------- RENDER ----------------
  return (
    <MenuLateral>
      <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
        <header className="mb-6">
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Configurações
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
            Personalize o comportamento do sistema de acordo com a sua preferência.
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">
          {/* APARÊNCIA */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Aparência
            </h2>

            {/* Tema automático */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Tema automático
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Ajusta automaticamente entre claro e escuro conforme o horário
                  (dia = claro, noite = escuro).
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTemaAutomatico((v) => !v)}
                className={`relative flex items-center w-11 h-6 rounded-full px-1 transition ${
                  temaAutomatico ? "bg-emerald-500" : "bg-slate-500"
                }`}
              >
                <span
                  className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    temaAutomatico ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Cor de destaque */}
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                Cor de destaque
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                Usada em botões principais, elementos selecionados e detalhes.
              </p>

              <div className="flex items-center gap-3">
                {([
                  { id: "azul", label: "Azul", cor: "bg-sky-500" },
                  { id: "verde", label: "Verde", cor: "bg-emerald-500" },
                  { id: "rosa", label: "Rosa", cor: "bg-pink-500" },
                ] as { id: CorDestaque; label: string; cor: string }[]).map(
                  (opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCorDestaque(opt.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition ${
                        corDestaque === opt.id
                          ? "border-[var(--accent-color)] text-slate-900 dark:text-slate-100 bg-slate-50/80 dark:bg-slate-900/40"
                          : "border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50/60 dark:hover:bg-slate-900/40"
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full ${opt.cor} shadow`}
                      />
                      {opt.label}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Tamanho da fonte */}
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                Tamanho da fonte
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                Ajuste a legibilidade da interface.
              </p>

              <div className="flex flex-wrap gap-2">
                {([
                  { id: "pequena", label: "Pequena" },
                  { id: "padrao", label: "Padrão" },
                  { id: "grande", label: "Grande" },
                ] as { id: FonteTamanho; label: string }[]).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTamanhoFonte(opt.id)}
                    className={`px-3 py-1.5 rounded-full border text-xs transition ${
                      tamanhoFonte === opt.id
                        ? "border-[var(--accent-color)] text-slate-900 dark:text-slate-100 bg-slate-50/80 dark:bg-slate-900/40"
                        : "border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50/60 dark:hover:bg-slate-900/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Animações / efeitos */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Efeitos de interface
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Bordas brilhantes, efeitos de hover e transições suaves.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAnimacoesAtivas((v) => !v)}
                className={`relative flex items-center w-11 h-6 rounded-full px-1 transition ${
                  animacoesAtivas ? "bg-emerald-500" : "bg-slate-500"
                }`}
              >
                <span
                  className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    animacoesAtivas ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* AUTENTICAÇÃO / SENHA */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Autenticação e segurança
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Altere a senha de acesso da sua conta. Em uma versão com backend, os
              dados seriam enviados ao servidor de forma segura.
            </p>

            <form className="flex flex-col gap-3 mt-1" onSubmit={handleAlterarSenha}>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Senha atual
                </label>
                <input
                  type="password"
                  value={senhaAtual}
                  onChange={(e) => setSenhaAtual(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Nova senha
                </label>
                <input
                  type="password"
                  value={novaSenha}
                  onChange={(e) => setNovaSenha(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Confirmar nova senha
                </label>
                <input
                  type="password"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                />
              </div>

              {mensagemSenha.tipo && (
                <div
                  className={`mt-1 text-xs rounded-md px-3 py-2 ${
                    mensagemSenha.tipo === "sucesso"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                      : "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
                  }`}
                >
                  {mensagemSenha.texto}
                </div>
              )}

              <div className="flex justify-end mt-3">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[var(--accent-color)] text-white text-sm hover:brightness-110 transition"
                >
                  Atualizar senha
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* SOBRE O SISTEMA */}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 mb-10">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">
            Sobre o sistema
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Informações gerais sobre a aplicação, versão instalada e políticas.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Versão
              </h3>
              <p className="text-slate-800 dark:text-slate-100">
                Odonto Agenda <span className="font-semibold">v{versaoSistema}</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Desenvolvido por Guilherme – Sala Criativa.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Hardware / navegador
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-200 break-words">
                {hardwareInfo}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Termos e privacidade
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-200">
                Este sistema destina-se exclusivamente ao uso interno da clínica.
                Dados de pacientes devem ser tratados com sigilo, conforme boas
                práticas de proteção de dados. Em uma versão oficial, esta seção
                exibiria os Termos de Serviço e a Política de Privacidade completos.
              </p>
            </div>
          </div>
        </section>
      </div>
    </MenuLateral>
  );
};

export default Configuracoes;
