"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Zap, Shield, Info } from "lucide-react";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  // Garante que a variável CSS --header-height reflita a altura atual do header
  useEffect(() => {
    const setHeaderHeight = () => {
      const h = headerRef.current?.offsetHeight ?? 0;
      document.documentElement.style.setProperty("--header-height", `${h}px`);
    };
    setHeaderHeight();
    window.addEventListener("resize", setHeaderHeight);
    return () => window.removeEventListener("resize", setHeaderHeight);
  }, 
  []);

  const nav_links = [
    { name: "Sobre", href: "/#Sobre" },
    { name: "Novidades", href: "/#Novidades" },
    { name: "Ofertas", href: "/#Ofertas" },
    { name: "Blog", href: "/blog" },
    { name: "Suporte", href: "/suporte" },
  ];

  const info_list = [
    { title: "Velocidade", desc: "Entrega em milissegundos.", icon: <Zap size={16} /> },
    { title: "Segurança", desc: "Ponta a ponta.", icon: <Shield size={16} /> },
    { title: "Suporte", desc: "Disponível 24/7.", icon: <Info size={16} /> },
  ];

  return (
    <header ref={headerRef} className="fixed left-0 top-0 w-full bg-[var(--base-color)] text-[var(--text-color)] transition-all duration-300 z-50">
      <div className="flex justify-between items-center px-6 md:px-12 py-6 max-w-7xl mx-auto">

        {/* Logo */}
        <div className="z-50">
          <h1 className="text-2xl font-bold select-none">Web Chat</h1>
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-6">

          {/* Dropdown Desktop */}
          <div className="relative group py-2">
            <div className="w-5 h-5 flex items-center justify-center rounded-full cursor-pointer transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-1 group-hover:rotate-[360deg] group-hover:bg-[var(--accent-color)] group-hover:text-white">
              <ChevronDown size={20} />
            </div>

            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
              <div className="bg-[var(--base-color)] border border-[var(--text-color)]/10 w-64 rounded-2xl p-4 shadow-xl shadow-black/10">
                <ul className="space-y-3">
                  {info_list.map((item, index) => (
                    <li key={index} className="flex gap-3 p-2 rounded-xl hover:bg-[var(--accent-color)]/10 transition-colors">
                      <div className="text-[var(--accent-color)] mt-1">{item.icon}</div>
                      <div>
                        <h3 className="font-bold text-sm text-[var(--text-color)]">{item.title}</h3>
                        <p className="text-[10px] opacity-60 leading-tight">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Links de Navegação Desktop */}
          <ul className="flex items-center gap-6">
            {nav_links.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="inline-block font-bold opacity-80 transition-all duration-300 hover:-translate-y-1 hover:opacity-100"
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/login"
                className="inline-block font-black text-[hsl(from_var(--accent-color)_h_s_100%)] bg-[var(--accent-color)] px-6 py-2 rounded-full transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-[var(--accent-color)]/20"
              >
                Entrar
              </Link>
            </li>
          </ul>
        </nav>

        {/* Botão Mobile (Hambúrguer) */}
        <div className="md:hidden z-50 flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text- focus:ring-2 focus:ring-[var(--accent-color)] rounded-lg transition-colors"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (lateral) — colocado dentro do header como elemento absoluto/ fixo abaixo do header
          - O código usa a variável CSS --header-height (setada via JS) para posicionar o topo do drawer
          - drawer vem da lateral (direita) e tem seu próprio scroll vertical
          - overflow-x está desativado para evitar scroll horizontal
          - z-index do drawer é menor que o do header para garantir que o header sempre fique acima
      */}

      <div
        aria-hidden={!isMenuOpen}
        className={`md:hidden fixed right-0 top-[var(--header-height)] h-[calc(100vh)] w-full transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} bg-[var(--base-color)] shadow-lg z-40 overflow-y-auto overflow-x-hidden`}
      >
        <div className="px-6 py-6">
          {/* Conteúdo do menu */}
          <ul className="flex flex-col gap-6 mt-4">
            <li>
              <button
                onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                className="flex items-center justify-between w-full font-bold opacity-90 py-2"
              >
                <span>Recursos</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${isMobileDropdownOpen ? 'max-h-60 mt-4' : 'max-h-0'}`}>
                <ul className="flex flex-col gap-3">
                  {info_list.map((item, i) => (
                    <li key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-[var(--base-color)] active:scale-95 transition-transform">
                      <div className="p-2 rounded-lg bg-[hsl(from_var(--accent-color)_h_s_l_/_0.1)] text-[var(--accent-color)]">{item.icon}</div>
                      <div className="text-left">
                        <h3 className="font-bold text-base leading-tight">{item.title}</h3>
                        <p className="text-xs opacity-70 leading-snug">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            {nav_links.map((item) => (
              <li key={item.name}>
                <Link href={item.href} onClick={() => setIsMenuOpen(false)} className="block font-bold opacity-80 hover:text-[var(--accent-color)] active:scale-95 transition-all py-2">
                  {item.name}
                </Link>
              </li>
            ))}

            <li>
              <Link href="/login" onClick={() => setIsMenuOpen(false)} className="block text-center font-black text-white bg-[var(--accent-color)] px-8 py-3 rounded-2xl text-lg shadow-lg active:brightness-90 transition-all">
                Entrar
              </Link>
            </li>

            {/* Espaço extra para empurrar conteúdo e permitir scroll suave */}
            <li className="h-10" aria-hidden />
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;