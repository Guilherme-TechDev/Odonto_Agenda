import React, { useEffect, useRef, useState } from "react";
import {
  X,
  User,
  Phone,
  CalendarDays,
  IdCard,
  MapPin,
  Briefcase,
  Camera,
} from "lucide-react";

// Tipo dos dados do usuário
export interface PerfilDados {
  id: number | string;
  nome: string;
  telefone: string;
  dataNascimento: string; // formato "yyyy-MM-dd" ou "dd/MM/yyyy" (apenas exibição)
  cpf: string;
  genero: "masculino" | "feminino" | "outro";
  endereco: string;
  cargo: string;
  fotoUrl?: string; // opcional
}

interface ModalPerfilUsuarioProps {
  aberto: boolean;
  onClose: () => void;
  dadosIniciais: PerfilDados;
  onSalvar?: (dados: PerfilDados, novaFoto?: File | null) => void;
}

const ModalPerfilUsuario: React.FC<ModalPerfilUsuarioProps> = ({
  aberto,
  onClose,
  dadosIniciais,
  onSalvar,
}) => {
  const [dados, setDados] = useState<PerfilDados>(dadosIniciais);
  const [previewFoto, setPreviewFoto] = useState<string | undefined>(
    dadosIniciais.fotoUrl
  );
  const [arquivoFoto, setArquivoFoto] = useState<File | null>(null);
  const inputFileRef = useRef<HTMLInputElement | null>(null);

  // Sempre que abrir o modal, sincroniza com dadosIniciais
  useEffect(() => {
    if (aberto) {
      setDados(dadosIniciais);
      setPreviewFoto(dadosIniciais.fotoUrl);
      setArquivoFoto(null);
    }
  }, [aberto, dadosIniciais]);

  // Fechar com ESC
  useEffect(() => {
    if (!aberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [aberto, onClose]);

  if (!aberto) return null;

  const handleChange =
    (campo: keyof PerfilDados) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setDados((prev) => ({
        ...prev,
        [campo]: e.target.value,
      }));
    };

  const handleSelecaoFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setArquivoFoto(file);
    const urlPreview = URL.createObjectURL(file);
    setPreviewFoto(urlPreview);
  };

  const handleSalvar = () => {
    if (!dados.nome.trim()) {
      alert("Informe o nome do usuário.");
      return;
    }

    if (!dados.telefone.trim()) {
      alert("Informe o telefone do usuário.");
      return;
    }

    if (onSalvar) {
      onSalvar(dados, arquivoFoto);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Meu perfil
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
              Visualize e atualize seus dados pessoais usados no sistema.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-red-100/80 dark:hover:bg-red-900/40 text-red-500 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Corpo com scroll interno */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Linha superior: avatar + dados principais */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Avatar */}
            <div className="flex flex-col items-center sm:items-start gap-2">
              <div className="relative">
                {previewFoto ? (
                  <img
                    src={previewFoto}
                    alt="Foto de perfil"
                    className="w-20 h-20 rounded-full object-cover border border-slate-300 dark:border-slate-600"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center border border-slate-300 dark:border-slate-600">
                    <User className="text-slate-500 dark:text-slate-300" size={32} />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => inputFileRef.current?.click()}
                  className="absolute bottom-0 right-0 p-1 rounded-full bg-sky-600 hover:bg-sky-700 text-white shadow"
                >
                  <Camera size={14} />
                </button>

                <input
                  ref={inputFileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleSelecaoFoto}
                />
              </div>

              <span className="text-[11px] text-slate-400 dark:text-slate-400">
                Clique no ícone para alterar a foto.
              </span>
            </div>

            {/* Nome + telefone */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <User size={14} />
                  Nome completo
                </label>
                <input
                  type="text"
                  value={dados.nome}
                  onChange={handleChange("nome")}
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                             text-slate-800 dark:text-slate-50 border border-slate-300
                             dark:border-slate-700 text-xs focus:outline-none
                             focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <Phone size={14} />
                  Telefone
                </label>
                <input
                  type="text"
                  value={dados.telefone}
                  onChange={handleChange("telefone")}
                  placeholder="(64) 9 9999-9999"
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                             text-slate-800 dark:text-slate-50 border border-slate-300
                             dark:border-slate-700 text-xs focus:outline-none
                             focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          </div>

          {/* Linha: data nasc / cpf / cargo */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                <CalendarDays size={14} />
                Data de nascimento
              </label>
              <input
                type="text"
                value={dados.dataNascimento}
                readOnly
                className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                           text-slate-500 dark:text-slate-400 border border-slate-300
                           dark:border-slate-700 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                <IdCard size={14} />
                CPF
              </label>
              <input
                type="text"
                value={dados.cpf}
                readOnly
                className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                           text-slate-500 dark:text-slate-400 border border-slate-300
                           dark:border-slate-700 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                <Briefcase size={14} />
                Cargo
              </label>
              <input
                type="text"
                value={dados.cargo}
                readOnly
                className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                           text-slate-500 dark:text-slate-400 border border-slate-300
                           dark:border-slate-700 text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Gênero + endereço */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Gênero
              </label>
              <select
                value={dados.genero}
                onChange={handleChange("genero")}
                className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                           text-slate-800 dark:text-slate-50 border border-slate-300
                           dark:border-slate-700 text-xs focus:outline-none
                           focus:ring-2 focus:ring-sky-500"
              >
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
                <option value="outro">Outro / neutro</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                <MapPin size={14} />
                Endereço completo
              </label>
              <textarea
                value={dados.endereco}
                onChange={handleChange("endereco")}
                rows={2}
                placeholder="Rua, número, complemento, bairro, cidade, UF"
                className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800
                           text-slate-800 dark:text-slate-50 border border-slate-300
                           dark:border-slate-700 text-xs focus:outline-none
                           focus:ring-2 focus:ring-sky-500 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs md:text-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSalvar}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs md:text-sm hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 transition"
          >
            Salvar alterações
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalPerfilUsuario;
