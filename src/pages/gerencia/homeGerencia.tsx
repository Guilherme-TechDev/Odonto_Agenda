// src/pages/gerencia/homeGerencia.tsx
import React, { useEffect, useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Users, UserCog, CalendarCheck2, ClipboardList } from "lucide-react";

const HomeGerencia: React.FC = () => {
  const [saudacao, setSaudacao] = useState("");
  const [frase, setFrase] = useState("");

  useEffect(() => {
    const agora = new Date();
    const hora = agora.getHours();

    let texto = "";
    if (hora < 12) texto = "Bom dia";
    else if (hora < 18) texto = "Boa tarde";
    else texto = "Boa noite";

    setSaudacao(texto);

    const frases = [
      "Gestão eficiente começa com dados claros.",
      "Pequenos ajustes na agenda evitam grandes problemas na clínica.",
      "Equipe organizada, pacientes bem atendidos.",
      "Monitorar hoje é decidir melhor amanhã."
    ];
    setFrase(frases[Math.floor(Math.random() * frases.length)]);
  }, []);

  // Mock de indicadores
  const totalMedicos = 8;
  const totalUsuarios = 14;
  const consultasHoje = 32;
  const taxaOcupacao = 86;

  return (
    <MenuLateral>
      <>
        <main className="flex-1 flex flex-col gap-6 p-6 bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
          {/* TOPO */}
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Painel da Gerência
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Acompanhe rapidamente a operação da clínica.
              </p>
            </div>

            <div className="text-right text-sm">
              <p className="font-medium">
                {saudacao},{" "}
                <span className="text-sky-700 dark:text-sky-400 font-semibold">
                  gestor(a)
                </span>
              </p>
              <p className="text-slate-500 dark:text-slate-400 max-w-xs">{frase}</p>
            </div>
          </header>

          {/* CARDS RESUMO */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex items-center gap-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-sky-600 text-white">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Médicos cadastrados
                </p>
                <p className="text-xl font-semibold">{totalMedicos}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex items-center gap-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-emerald-600 text-white">
                <UserCog size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Usuários do sistema
                </p>
                <p className="text-xl font-semibold">{totalUsuarios}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex items-center gap-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-amber-500 text-white">
                <CalendarCheck2 size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Consultas de hoje
                </p>
                <p className="text-xl font-semibold">{consultasHoje}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex items-center gap-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-violet-600 text-white">
                <ClipboardList size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Taxa de ocupação
                </p>
                <p className="text-xl font-semibold">{taxaOcupacao}%</p>
              </div>
            </div>
          </section>

          {/* SEÇÕES INFERIORES */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Próximas ações / lembretes */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold mb-3">
                Próximas ações recomendadas
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>• Revisar horários de atendimento dos médicos com baixa ocupação.</li>
                <li>• Conferir usuários com acesso sem login nos últimos 30 dias.</li>
                <li>• Avaliar fila de espera e encaixes para o próximo mês.</li>
              </ul>
            </div>

            {/* Atalhos */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold mb-3">
                Atalhos da gerência
              </h2>
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="px-3 py-1 rounded-full border border-slate-300 bg-slate-50 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                  Cadastrar médico
                </span>
                <span className="px-3 py-1 rounded-full border border-slate-300 bg-slate-50 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                  Gerenciar usuários
                </span>
                <span className="px-3 py-1 rounded-full border border-slate-300 bg-slate-50 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                  Relatórios da agenda
                </span>
              </div>
            </div>
          </section>
        </main>
      </>
    </MenuLateral>
  );
};

export default HomeGerencia;
