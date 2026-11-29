import { useState } from "react";
import { Link, NavLink } from "react-router";
import { useCarrinho } from "../context/CarrinhoContext";
import { useAuth } from "../context/CadaginContext";

const classeLink = ({ isActive }) =>
  isActive ? "text-amber-400" : "hover:text-amber-400";

export default function Header() {
  const { quantidade } = useCarrinho();
  const { usuario, sair } = useAuth();
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="border-b border-amber-500/20 bg-black/90 sticky top-0 z-30 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4 flex items-center justify-between gap-3 md:gap-5">
        <Link to="/" aria-label="Página inicial" onClick={fecharMenu} className="shrink-0">
          <img
            src="/img/logo.png"
            alt="Aviões e Músicas"
            className="w-24 sm:w-32 md:w-40"
          />
        </Link>

        {/* Navegação desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-300">
          <NavLink to="/" className={classeLink}>
            Início
          </NavLink>
          <NavLink to="/comprar" className={classeLink}>
            Comprar
          </NavLink>
          <NavLink to="/cadastro" className={classeLink}>
            Cadastrar
          </NavLink>
          <Link
            to="/carrinho"
            className="rounded-lg border border-amber-500/50 px-3 py-2 text-amber-400 hover:bg-amber-500/10"
          >
            Carrinho ({quantidade})
          </Link>
          {usuario ? (
            <>
              <span className="hidden lg:inline text-neutral-400 max-w-[180px] truncate">
                Olá, {usuario.nome || usuario.email}
              </span>
              <button
                onClick={sair}
                className="rounded-lg bg-amber-500 px-3 py-2 font-semibold text-black hover:bg-amber-400"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <NavLink to="/cadastro-usuario" className={classeLink}>
                Criar conta
              </NavLink>
              <Link
                to="/login"
                className="rounded-lg bg-amber-500 px-3 py-2 font-semibold text-black hover:bg-amber-400"
              >
                Entrar
              </Link>
            </>
          )}
        </nav>

        {/* Ações mobile: carrinho + hambúrguer */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            to="/carrinho"
            onClick={fecharMenu}
            aria-label={`Carrinho com ${quantidade} itens`}
            className="rounded-lg border border-amber-500/50 px-3 py-2 text-sm text-amber-400 active:bg-amber-500/10"
          >
            Carrinho ({quantidade})
          </Link>
          <button
            type="button"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-amber-400 active:bg-white/10"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {menuAberto ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuAberto && (
        <nav
          id="menu-mobile"
          className="md:hidden border-t border-amber-500/20 bg-black/95 px-4 py-4 flex flex-col gap-1 text-neutral-200"
        >
          <NavLink to="/" onClick={fecharMenu} className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? "text-amber-400 bg-white/5" : "active:bg-white/10"}`}>
            Início
          </NavLink>
          <NavLink to="/comprar" onClick={fecharMenu} className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? "text-amber-400 bg-white/5" : "active:bg-white/10"}`}>
            Comprar
          </NavLink>
          <NavLink to="/cadastro" onClick={fecharMenu} className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? "text-amber-400 bg-white/5" : "active:bg-white/10"}`}>
            Cadastrar passeio
          </NavLink>

          <div className="mt-3 pt-4 border-t border-white/10 flex flex-col gap-3">
            {usuario ? (
              <>
                <p className="px-3 text-sm text-neutral-400 truncate">
                  Olá, {usuario.nome || usuario.email}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    fecharMenu();
                    sair();
                  }}
                  className="rounded-lg bg-amber-500 px-3 py-3 font-semibold text-black active:bg-amber-400"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={fecharMenu}
                  className="rounded-lg bg-amber-500 px-3 py-3 text-center font-semibold text-black active:bg-amber-400"
                >
                  Entrar
                </Link>
                <Link
                  to="/cadastro-usuario"
                  onClick={fecharMenu}
                  className="rounded-lg border border-white/20 px-3 py-3 text-center active:bg-white/10"
                >
                  Criar conta
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
