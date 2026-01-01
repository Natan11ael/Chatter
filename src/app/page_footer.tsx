
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    const nav_links = [
        { name: "Início", href: "/#Início" },
        { name: "Serviços", href: "/#Serviços" },
        { name: "Sobre", href: "/#Sobre" },
        { name: "Novidades", href: "/#Novidades" },
        { name: "Ofertas", href: "/#Ofertas" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <footer className="bg-[var(--base-color)] text-[hsl(from_var(--text-color)_h_s_calc(l_-_20))] py-12">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Coluna 1: Sobre */}
                <div className="space-y-4">
                    <h2 className="text-[var(--text-color)] text-xl font-bold">Web Chat</h2>
                    <p className="text-sm leading-relaxed">
                        Comunicação instantânea sem barreiras. Transformando a maneira como o mundo conversa, uma mensagem de cada vez, desde 2025.
                    </p>
                </div>

                {/* Coluna 2: Links Rápidos */}
                <div>
                    <h3 className="text-[var(--text-color)] font-semibold mb-4 text-lg">Links</h3>
                    <ul className="space-y-2 text-sm">
                        {nav_links.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    className="hover:text-[var(--text-color)] transition-colors"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Coluna 3: Suporte */}
                <div>
                    <h3 className="text-[var(--text-color)] font-semibold mb-4 text-lg">Suporte</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-[var(--text-color)] transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-[var(--text-color)] transition-colors">Termos de Uso</a></li>
                        <li><a href="#" className="hover:text-[var(--text-color)] transition-colors">Privacidade</a></li>
                    </ul>
                </div>

                {/* Coluna 4: Newsletter */}
                <div>
                    <h3 className="text-[var(--text-color)] font-semibold mb-4 text-lg">Newsletter</h3>
                    <form className="flex flex-col space-y-3">
                        <input
                            type="email"
                            placeholder="E-mail"
                            className="bg-[var(--base-color)] ring-1 ring-[var(--text-color)] rounded-md px-4 py-2 focus:outline-none focus:ring-2"
                        />
                        <input
                            type="password"
                            placeholder="Senha"
                            className="bg-[var(--base-color)] ring-1 ring-[var(--text-color)] rounded-md px-4 py-2 focus:outline-none focus:ring-2"
                        />
                        <button className="bg-[var(--accent-color)] hover:bg-[hsl(from_var(--accent-color)_h_s_calc(l_-_20))] text-[hsl(from_var(--accent-color)_h_s_100%)] font-medium py-2 rounded-md transition-colors">
                            Entrar
                        </button>
                    </form>
                </div>
            </div>

            {/* Faixa Inferior */}
            <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-[var(--text-color)] flex flex-col md:flex-row justify-between items-center text-sm">
                <p>&copy; {currentYear} Web Chat. Todos os direitos reservados.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="https://www.linkedin.com/in/natanael-sou/" className="hover:text-[var(--text-color)]">LinkedIn</a>
                    <a href="https://github.com/Natan11ael/" className="hover:text-[var(--text-color)]">GitHub</a>
                    <a href="https://x.com/NaytanFox" className="hover:text-[var(--text-color)]">Twitter</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;