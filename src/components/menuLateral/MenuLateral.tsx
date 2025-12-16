import {
  Home,
  CalendarCheck,
  CalendarDays,
  Users,
  Settings,
  LogOut,
  User,
  Moon,
  Sun,
  type LucideIcon,
  DollarSign,
  ClipboardList,
  UserCog,
  Headphones,
} from "lucide-react";
import {
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";

import ModalPerfilUsuario from "../ModalPerfilUsuario";
import type { PerfilDados } from "../ModalPerfilUsuario";

interface LayoutProps {
  children: ReactNode;
}

interface ItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  aberto: boolean;
  onClick?: () => void;
}

// IDs de perfil
const PERFIL = {
  BALCONISTA: 1,
  MEDICO: 2,
  GERENCIA: 3,
} as const;

type PerfilId = (typeof PERFIL)[keyof typeof PERFIL];

const MenuItem = ({ icon: Icon, label, active, aberto, onClick }: ItemProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center
      ${aberto ? "gap-3 px-4 justify-start" : "justify-center px-0"}
      py-2 w-full rounded-lg transition-all
      ${active ? "bg-slate-700" : "hover:bg-slate-800"}
      text-white`}
    >
      <Icon size={22} />
      {aberto && <span className="text-sm">{label}</span>}
    </button>
  );
};

const MenuLateral: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuAberto, setMenuAberto] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  // ✅ PERFIL ATUAL (lendo do localStorage, com fallback para BALCONISTA)
  const [perfilId, setPerfilId] = useState<PerfilId>(() => {
    const salvo = localStorage.getItem("perfilId");
    const num = salvo ? Number(salvo) : PERFIL.BALCONISTA;
    if (num === 1 || num === 2 || num === 3) return num as PerfilId;
    return PERFIL.BALCONISTA;
  });

  // CONTROLE DO MODAL DE PERFIL
  const [mostrarPerfil, setMostrarPerfil] = useState(false);

  // Mock de dados do usuário conforme o perfil
  const dadosUsuarioMock: PerfilDados = (() => {
    if (perfilId === PERFIL.MEDICO) {
      return {
        id: 2,
        nome: "Dr. Guilherme",
        telefone: "(64) 9 9999-9999",
        dataNascimento: "10/01/2000",
        cpf: "123.456.789-00",
        genero: "masculino",
        endereco: "Rua X, 123 - Centro, Rio Verde - GO",
        cargo: "Médico",
        fotoUrl: "/user.png",
      };
    }
    if (perfilId === PERFIL.GERENCIA) {
      return {
        id: 3,
        nome: "Guilherme (Gerente)",
        telefone: "(64) 9 9999-9999",
        dataNascimento: "10/01/2000",
        cpf: "123.456.789-00",
        genero: "masculino",
        endereco: "Rua X, 123 - Centro, Rio Verde - GO",
        cargo: "Gerência",
        fotoUrl: "/user.png",
      };
    }
    // BALCONISTA
    return {
      id: 1,
      nome: "Guilherme",
      telefone: "(64) 9 9999-9999",
      dataNascimento: "10/01/2000",
      cpf: "123.456.789-00",
      genero: "masculino",
      endereco: "Rua X, 123 - Centro, Rio Verde - GO",
      cargo: "Recepção",
      fotoUrl: "/user.png",
    };
  })();

  // --------- MENU DESLIZANTE ----------
  const abrirMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMenuAberto(true);
  };

  const iniciarFechamentoAposDelay = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setMenuAberto(false);
      setShowUserMenu(false);
      closeTimeoutRef.current = null;
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // --------- CONTROLE TEMA ----------
  const [tema, setTema] = useState<"light" | "dark">(() => {
    const salvo = (localStorage.getItem("tema") as "light" | "dark") || "light";
    return salvo;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (tema === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("tema", tema);
  }, [tema]);

  const alternarTema = () => {
    setTema((prev) => (prev === "light" ? "dark" : "light"));
  };

  // --------- LOGOUT ----------
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // --------- CALLBACK SALVAR PERFIL ----------
  const handleSalvarPerfil = (dados: PerfilDados, novaFoto?: File | null) => {
    console.log("Perfil atualizado:", dados, novaFoto);
    setMostrarPerfil(false);
  };

  // --------- TROCAR PERFIL (provisório) ----------
  const trocarPerfil = (novoPerfil: PerfilId) => {
    setPerfilId(novoPerfil);
    localStorage.setItem("perfilId", String(novoPerfil));
    setShowUserMenu(false);
  };

  return (
    <div className="h-screen overflow-hidden flex bg-slate-100 dark:bg-slate-900 transition-colors">
      {/* área que detecta o mouse pra abrir o menu */}
      <div
        className="fixed left-0 top-0 h-full w-2 z-20"
        onMouseEnter={abrirMenu}
      />

      {/* MENU LATERAL FIXO */}
      <aside
        className={`
          bg-[#1f1f1f] text-white flex flex-col border-r border-black/20
          transition-all duration-300 z-30 h-full
          ${menuAberto ? "w-56" : "w-20"}
        `}
        onMouseEnter={abrirMenu}
        onMouseLeave={iniciarFechamentoAposDelay}
      >
        {/* Topo / logo */}
        <div className="flex items-center gap-2 px-4 py-4 border-b border-black/30">
          <img src="/tooth.png" className="w-7 h-7" alt="Logo Odonto" />
          {menuAberto && <h2 className="text-lg font-semibold">Odonto</h2>}
        </div>

        {/* Itens do menu */}
        <nav className="flex flex-col gap-1 p-3">
          {/* ========= PERFIL 1 – BALCONISTA ========= */}
          {perfilId === PERFIL.BALCONISTA && (
            <>
              <MenuItem
                icon={Home}
                label="Início"
                aberto={menuAberto}
                active={location.pathname === "/"}
                onClick={() => navigate("/")}
              />
              <MenuItem
                icon={CalendarCheck}
                label="Agendamentos"
                aberto={menuAberto}
                active={location.pathname === "/agendamentos"}
                onClick={() => navigate("/agendamentos")}
              />
              <MenuItem
                icon={CalendarDays}
                label="Agenda"
                aberto={menuAberto}
                active={location.pathname === "/agenda"}
                onClick={() => navigate("/agenda")}
              />
              <MenuItem
                icon={Users}
                label="Pacientes"
                aberto={menuAberto}
                active={location.pathname === "/pacientes"}
                onClick={() => navigate("/pacientes")}
              />
              <MenuItem
                icon={DollarSign}
                label="Financeiro"
                aberto={menuAberto}
                active={location.pathname === "/financeiro"}
                onClick={() => navigate("/financeiro")}
              />
            </>
          )}

          {/* ========= PERFIL 2 – MÉDICO ========= */}
          {perfilId === PERFIL.MEDICO && (
            <>
              <div className="mb-1 text-[10px] uppercase tracking-wide text-slate-400">
                Área do médico
              </div>

              <MenuItem
                icon={Users}
                label="Pacientes Agendados"
                aberto={menuAberto}
                active={location.pathname === "/pacientes"}
                onClick={() => navigate("/pacientes")}
              />

              <MenuItem
                icon={ClipboardList}
                label="Pacientes"
                aberto={menuAberto}
                // 👉 rota que criamos no App.tsx
                active={location.pathname === "/medico/pacientes"}
                onClick={() => navigate("/medico/pacientes")}
              />


            </>
          )}

          {/* ========= PERFIL 3 – GERÊNCIA ========= */}
            {perfilId === PERFIL.GERENCIA && (
              <>
                <MenuItem
                  icon={Home}
                  label="Início"
                  aberto={menuAberto}
                  active={location.pathname === "/gerencia"}
                  onClick={() => navigate("/gerencia")}
                />

                <MenuItem
                  icon={CalendarCheck}
                  label="Agendamentos"
                  aberto={menuAberto}
                  active={location.pathname === "/agendamentos"}
                  onClick={() => navigate("/agendamentos")}
                />

                <MenuItem
                  icon={CalendarDays}
                  label="Agenda"
                  aberto={menuAberto}
                  active={location.pathname === "/agenda"}
                  onClick={() => navigate("/agenda")}
                />

                <MenuItem
                  icon={Users}
                  label="Pacientes"
                  aberto={menuAberto}
                  active={location.pathname === "/pacientes"}
                  onClick={() => navigate("/pacientes")}
                />

                <MenuItem
                  icon={DollarSign}
                  label="Financeiro"
                  aberto={menuAberto}
                  active={location.pathname === "/financeiro"}
                  onClick={() => navigate("/financeiro")}
                />

                {/* ----- Área Médica ----- */}
                <div className="mt-3 mb-1 text-[10px] uppercase tracking-wide text-slate-400">
                  Área médica
                </div>

              <MenuItem
                icon={Users}
                label="Pacientes Agendados"
                aberto={menuAberto}
                active={location.pathname === "/pacientes"}
                onClick={() => navigate("/pacientes")}
              />

              <MenuItem
                icon={ClipboardList}
                label="Pacientes"
                aberto={menuAberto}
                // 👉 rota que criamos no App.tsx
                active={location.pathname === "/medico/pacientes"}
                onClick={() => navigate("/medico/pacientes")}
              />


                {/* ----- Equipe ----- */}
                <div className="mt-3 mb-1 text-[10px] uppercase tracking-wide text-slate-400">
                  Equipe
                </div>

                <MenuItem
                  icon={Headphones}
                  label="Atendentes"
                  aberto={menuAberto}
                  active={location.pathname === "/atendentes"}
                  onClick={() => navigate("/atendentes")}
                />

                <MenuItem
                  icon={UserCog}
                  label="Cadastrar Médicos"
                  aberto={menuAberto}
                  active={location.pathname === "/gerencia/medicos"}
                  onClick={() => navigate("/gerencia/medicos")}
                />

                <MenuItem
                  icon={UserCog}
                  label="Usuários do Sistema"
                  aberto={menuAberto}
                  active={location.pathname === "/gerencia/usuarios"}
                  onClick={() => navigate("/gerencia/usuarios")}
                />
              </>
)}

        </nav>

        {/* RODAPÉ FIXO: tema + usuário */}
        <div className="mt-auto p-4 relative flex flex-col gap-3">
          {/* Toggle tema */}
          <button
            type="button"
            onClick={alternarTema}
            className="flex items-center gap-2 px-2 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
          >
            {tema === "dark" ? (
              <Sun size={18} className="text-yellow-300" />
            ) : (
              <Moon size={18} className="text-sky-300" />
            )}
            {menuAberto && (
              <span className="text-xs">
                {tema === "dark" ? "Modo claro" : "Modo escuro"}
              </span>
            )}
          </button>

          {/* Bloco usuário */}
          <button
            onClick={() => setShowUserMenu((prev) => !prev)}
            className="flex items-center gap-3 w-full py-2 px-2 rounded-lg hover:bg-slate-800 transition"
          >
            <img
              src={dadosUsuarioMock.fotoUrl}
              alt="Foto Perfil"
              className="w-10 h-10 rounded-full border border-slate-600 object-cover"
            />
            {menuAberto && (
              <div className="flex flex-col text-left">
                <span className="text-sm font-medium">
                  {dadosUsuarioMock.nome}
                </span>
                <span className="text-[11px] text-slate-400">
                  {dadosUsuarioMock.cargo}
                </span>
              </div>
            )}
          </button>

          {/* Menu flutuante usuário */}
          {showUserMenu && (
            <div className="absolute bottom-20 left-4 right-4 bg-[#2a2a2a] border border-black/30 rounded-xl shadow-xl py-2">
              <button
                className="w-full px-4 py-2 flex items-center gap-2 text-sm hover:bg-slate-800"
                onClick={() => {
                  setMostrarPerfil(true);
                  setShowUserMenu(false);
                }}
              >
                <User size={16} />
                Meu perfil
              </button>

              <button
                className="w-full px-4 py-2 flex items-center gap-2 text-sm hover:bg-slate-800"
                onClick={() => navigate("/configuracoes")}
              >
                <Settings size={16} />
                Configurações
              </button>

              {/* --------- TROCAR PERFIL (provisório) --------- */}
              <div className="mt-2 border-t border-slate-700 pt-2">
                <p className="px-4 text-[11px] text-slate-400 mb-1">
                  Trocar de perfil (teste)
                </p>
                <button
                  className="w-full px-4 py-1.5 text-xs text-left hover:bg-slate-800"
                  onClick={() => trocarPerfil(PERFIL.BALCONISTA)}
                >
                  Balconista
                </button>
                <button
                  className="w-full px-4 py-1.5 text-xs text-left hover:bg-slate-800"
                  onClick={() => trocarPerfil(PERFIL.MEDICO)}
                >
                  Médico
                </button>
                <button
                  className="w-full px-4 py-1.5 text-xs text-left hover:bg-slate-800"
                  onClick={() => trocarPerfil(PERFIL.GERENCIA)}
                >
                  Gerência
                </button>
              </div>

              <button
                onClick={logout}
                className="mt-1 w-full px-4 py-2 flex items-center gap-2 text-sm text-red-400 hover:bg-red-900/30"
              >
                <LogOut size={16} />
                Sair
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* MODAL DE PERFIL */}
      {mostrarPerfil && (
        <ModalPerfilUsuario
          aberto={mostrarPerfil}
          onClose={() => setMostrarPerfil(false)}
          dadosIniciais={dadosUsuarioMock}
          onSalvar={handleSalvarPerfil}
        />
      )}

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 h-full relative bg-slate-100 dark:bg-slate-900 transition-colors overflow-y-auto">
        <div className="px-6 py-6">{children}</div>
      </main>
    </div>
  );
};

export default MenuLateral;
