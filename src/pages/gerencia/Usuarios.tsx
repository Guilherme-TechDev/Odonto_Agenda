// src/pages/gerencia/Usuarios.tsx
import React, { useMemo, useState } from "react";
import MenuLateral from "../../components/menuLateral/MenuLateral";
import { Search, Shield, UserCircle2 } from "lucide-react";

interface Usuario {
  id: number;
  nome: string;
  email: string;
  perfil: "Gerência" | "Médico" | "Secretaria";
  ativo: boolean;
}

const usuariosMock: Usuario[] = [
  {
    id: 1,
    nome: "Guilherme Souza",
    email: "guilherme@clinica.com",
    perfil: "Gerência",
    ativo: true,
  },
  {
    id: 2,
    nome: "Dra. Ana Paula",
    email: "ana.paula@clinica.com",
    perfil: "Médico",
    ativo: true,
  },
  {
    id: 3,
    nome: "Maria Oliveira",
    email: "maria.secretaria@clinica.com",
    perfil: "Secretaria",
    ativo: true,
  },
  {
    id: 4,
    nome: "Dr. Marcos Silva",
    email: "marcos.silva@clinica.com",
    perfil: "Médico",
    ativo: false,
  },
];

const Usuarios: React.FC = () => {
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => {
    if (!busca.trim()) return usuariosMock;
    const termo = busca.toLowerCase();
    return usuariosMock.filter(
      (u) =>
        u.nome.toLowerCase().includes(termo) ||
        u.email.toLowerCase().includes(termo) ||
        u.perfil.toLowerCase().includes(termo)
    );
  }, [busca]);

  return (
    <MenuLateral>
      <>
        <main className="flex-1 flex flex-col gap-6 p-6 bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
          {/* TOPO */}
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Usuários do Sistema
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Controle de acesso e perfis da clínica.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Shield size={18} />
              <span>Somente gerência</span>
            </div>
          </header>

          {/* CAMPO DE BUSCA */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-300 
                            px-3 py-2 dark:bg-slate-900 dark:border-slate-800">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                className="bg-transparent text-slate-900 dark:text-slate-200 w-full outline-none text-sm"
                placeholder="Pesquisar usuário por nome, e-mail ou perfil..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>

            {/* TABELA / LISTA */}
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase dark:border-slate-700 dark:text-slate-400">
                    <th className="py-2 pr-4 text-left">Usuário</th>
                    <th className="py-2 px-4 text-left">E-mail</th>
                    <th className="py-2 px-4 text-left">Perfil</th>
                    <th className="py-2 px-4 text-left">Status</th>
                    <th className="py-2 pl-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtrados.map((u) => (
                    <tr
                      key={u.id}
                      className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                    >
                      <td className="py-2 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            <UserCircle2 size={18} />
                          </div>
                          <span className="font-medium">{u.nome}</span>
                        </div>
                      </td>
                      <td className="py-2 px-4 text-slate-600 dark:text-slate-300">
                        {u.email}
                      </td>
                      <td className="py-2 px-4">
                        <span className="inline-flex items-center rounded-full border border-slate-300 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-600 dark:text-slate-300">
                          {u.perfil}
                        </span>
                      </td>
                      <td className="py-2 px-4">
                        {u.ativo ? (
                          <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                            Ativo
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            Inativo
                          </span>
                        )}
                      </td>
                      <td className="py-2 pl-4 text-right">
                        <button className="text-xs px-2 py-1 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800">
                          Editar
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filtrados.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-4 text-center text-slate-500 dark:text-slate-500"
                      >
                        Nenhum usuário encontrado para essa busca.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </>
    </MenuLateral>
  );
};

export default Usuarios;
