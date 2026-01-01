import Image from 'next/image';
import { ShieldCheck, CheckCircle, Zap, Globe, Lock, Cpu, Layout, MessageSquare, Video, ShieldAlert, Globe2, Users, Users2, Heart, Sparkles, Calendar, ArrowUpRight } from 'lucide-react';
import Header from './page_header';
import Footer from './page_footer';

// 1. Mudamos para export default function para o Next.js reconhecer a página
export default function Page() {

  const stats = [
    { label: "Usuários Ativos", value: "2M+", icon: <Users2 className="w-5 h-5" /> },
    { label: "Mensagens Seguras", value: "500M", icon: <ShieldCheck className="w-5 h-5" /> },
    { label: "Países Alcançados", value: "120+", icon: <Heart className="w-5 h-5" /> },
  ];

  const techs = [
    {
      title: "Criptografia de Ponta",
      desc: "Proteção total com protocolos AES-256 e RSA de última geração.",
      icon: <Lock className="w-8 h-8" />,
    },
    {
      title: "Next.js 15 & React",
      desc: "Interface ultra veloz com renderização no servidor e streaming de dados.",
      icon: <Cpu className="w-8 h-8" />,
    },
    {
      title: "Baixa Latência",
      desc: "Comunicação em tempo real via WebSockets para conversas instantâneas.",
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: "Segurança Avançada",
      desc: "Autenticação multifator e proteção contra ataques DDoS integrada.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
    {
      title: "Infraestrutura Global",
      desc: "Servidores distribuídos em Edge para garantir conexão estável em qualquer lugar.",
      icon: <Globe className="w-8 h-8" />,
    },
    {
      title: "UI/UX Responsiva",
      desc: "Design adaptável para qualquer dispositivo, focado na experiência do usuário.",
      icon: <Layout className="w-8 h-8" />,
    },
  ];

  const services = [
    {
      title: "Chat em Tempo Real",
      desc: "Mensageria instantânea com status de digitação e confirmação de leitura em tempo real.",
      icon: <MessageSquare className="w-8 h-8" />,
    },
    {
      title: "Videoconferência HD",
      desc: "Chamadas de vídeo e voz com qualidade cristalina e compartilhamento de tela integrado.",
      icon: <Video className="w-8 h-8" />,
    },
    {
      title: "Grupos e Comunidades",
      desc: "Crie espaços para milhares de membros com ferramentas avançadas de moderação.",
      icon: <Users className="w-8 h-8" />,
    },
    {
      title: "Proteção de Dados",
      desc: "Auditoria de segurança constante e conformidade total com a LGPD e GDPR.",
      icon: <ShieldAlert className="w-8 h-8" />,
    },
    {
      title: "API para Desenvolvedores",
      desc: "Integre nosso chat em seu próprio sistema com nossa documentação robusta.",
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: "Suporte Global",
      desc: "Atendimento especializado 24/7 para garantir que sua comunicação nunca pare.",
      icon: <Globe2 className="w-8 h-8" />,
    },
  ];

  const news = [
    {
      date: "31 Dez, 2025",
      isoDate: "",
      tag: "Novo",
      title: "Integração com Inteligência Artificial",
      desc: "Agora você pode resumir conversas longas e traduzir mensagens instantaneamente com nosso novo assistente nativo.",
      image: "/og-image.png",
      imageAlt: "",
      href: "#"
    },
    {
      date: "20 Dez, 2025",
      isoDate: "",
      tag: "Atualização",
      title: "Chamadas de Vídeo 4K",
      desc: "Otimizamos nossa infraestrutura para suportar videoconferências em ultra resolução com 40% menos consumo de dados.",
      image: "/og-image.png",
      imageAlt: "",
      href: "#"

    },
    {
      date: "05 Dez, 2025",
      isoDate: "",
      tag: "Segurança",
      title: "Criptografia Quântica",
      desc: "Implementamos uma camada extra de proteção preparada para os desafios da computação quântica.",
      image: "/og-image.png",
      imageAlt: "",
      href: "#"
    }
  ];

  // Configuração dos Planos
  const plans = [
    {
      name: "Gratuito",
      price: "R$0",
      description: "Comece a conversar agora mesmo.",
      features: [
        "Até 50 usuários",
        "1GB de armazenamento",
        "Chat básico em tempo real",
        "Suporte Comunitário",
      ],
      isPopular: false,
    },
    {
      name: "Prata",
      price: "R$49",
      description: "O plano ideal para pequenas equipes.",
      features: [
        "Até 500 usuários",
        "50GB de armazenamento",
        "Videoconferência HD",
        "Suporte Prioritário",
        "Integrações API básicas",
      ],
      isPopular: true,
    },
    {
      name: "Ouro",
      price: "R$199",
      description: "Soluções completas para empresas.",
      features: [
        "Usuários Ilimitados",
        "Armazenamento Ilimitado",
        "Videoconferência 4K",
        "Suporte 24/7 Dedicado",
        "Criptografia Empresarial",
        "Funcionalidades IA",
      ],
      isPopular: false,
    },
  ];

  return (
    <>
      <Header />
      <main className="w-full bg-[var(--base-color)] text-[var(--text-color)] overflow-x-hidden">
        {/* SEÇÃO 1: HERO */}
        <section id="Início" className="relative w-full min-h-screen flex items-center justify-center md:justify-start overflow-hidden">
          {/* Imagem de Fundo (decorativa => alt="") */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/og-image.png"
              alt="" // se for puramente decorativa
              fill
              priority
              className="object-cover object-center md:object-left"
              style={{ objectPosition: 'center' }}
            />
            {/* Overlay: gradiente leve para garantir contraste em telas pequenas */}
            <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.35)] via-[rgba(0,0,0,0.18)] to-[rgba(0,0,0,0.45)] md:bg-[hsl(var(--base-color)/0.6)]" />
          </div>

          {/* Conteúdo */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex justify-center md:justify-start">
            <div className="w-full sm:w-[92%] md:w-3/4 lg:w-1/2 max-w-2xl text-left flex flex-col items-start">
              <h2 className="font-bold mb-4 leading-tight text-[var(--text-color)]
                     text-[clamp(1.5rem,4.5vw,2.75rem)] md:text-[clamp(2.25rem,3.6vw,3.5rem)]">
                Converse virtualmente com seus amigos e comunidades.
              </h2>

              <p className="mb-6 text-[clamp(0.95rem,2.2vw,1.125rem)] md:text-lg opacity-90">
                Web Chat: o melhor em segurança e disponibilidade na comunicação virtual.
                Não seja o último a estar atualizado!
              </p>

              <button
                aria-label="Comece agora - criar conta"
                className="font-bold rounded-lg px-6 py-3 md:px-8 md:py-4 transition-transform transform hover:scale-105 active:scale-95
                   bg-[var(--accent-color)] text-white shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--accent-color)]/40">
                Comece Agora
              </button>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2: ABOUT */}
        <section id="sobre" className="py-20 sm:py-24 w-full bg-[var(--base-color)] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            {/* Usando grid para controle mais previsível de empilhamento */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

              {/* Conteúdo Textual (lado esquerdo em desktop; topo em mobile) */}
              <div className="order-1 lg:order-1">
                <span className="text-[var(--accent-color)] font-bold tracking-widest uppercase text-sm mb-4 block">
                  Nossa Missão
                </span>

                <h2 className="font-bold mb-4 tracking-tight text-[var(--text-color)]
                       text-[clamp(1.5rem,4.2vw,2.5rem)] leading-[1.05]">
                  Redefinindo a conexão humana na era digital.
                </h2>

                <p className="mb-4 text-[clamp(0.95rem,2.1vw,1.125rem)] text-[var(--text-color)] opacity-70 leading-relaxed">
                  O Web Chat nasceu em 2023 com um propósito simples: criar um ambiente onde a comunicação fosse
                  tão natural quanto uma conversa presencial, mas com a segurança que os tempos modernos exigem.
                </p>

                <p className="mb-6 text-[clamp(0.95rem,2.1vw,1.125rem)] text-[var(--text-color)] opacity-70 leading-relaxed">
                  Hoje, somos uma equipe global dedicada a garantir que sua privacidade nunca seja o preço a pagar
                  pela conveniência. Acreditamos que a tecnologia deve servir às pessoas, e não o contrário.
                </p>

                {/* Grid de Estatísticas: ajusta-se bem em mobile */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mt-2">
                  {stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-3 sm:p-4 rounded-2xl bg-[hsl(from_var(--text-color)_h_s_l_/_0.03)]
                         border border-[hsl(from_var(--text-color)_h_s_l_/_0.08)] flex flex-col items-start"
                      role="group"
                    >
                      <div className="text-[var(--accent-color)] mb-2">{stat.icon}</div>
                      <div className="text-lg sm:text-2xl font-bold text-[var(--text-color)]">{stat.value}</div>
                      <div className="text-xs sm:text-sm text-[var(--text-color)] opacity-50 uppercase font-semibold mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Elemento Visual (lado direito em desktop; abaixo em mobile) */}
              <div className="order-2 lg:order-2 relative w-full flex justify-center lg:justify-end">
                {/* decoração leve - escondida em telas muito pequenas para performance */}
                <div aria-hidden="true" className="hidden sm:block absolute -inset-x-6 top-1/2 -translate-y-1/2 w-64 h-64
                                          bg-[var(--accent-color)] opacity-20 blur-[60px] rounded-full" />

                {/* Composição de cards: usar aspect-* e widths responsivos */}
                <div className="relative z-10 grid grid-cols-2 gap-4 w-full max-w-lg">

                  {/* Coluna 1 */}
                  <div className="space-y-4">
                    <div className="rounded-3xl bg-[hsl(from_var(--text-color)_h_s_l_/_0.05)]
                            border border-[hsl(from_var(--text-color)_h_s_l_/_0.1)]
                            overflow-hidden flex items-center justify-center
                            aspect-[4/3] sm:aspect-[3/2]">
                      <span className="text-[var(--text-color)] opacity-20 group-hover:scale-110 transition-transform duration-500 font-bold italic">
                        Integridade
                      </span>
                    </div>

                    <div className="rounded-3xl bg-[var(--accent-color)] p-6 sm:p-8 flex items-end aspect-[4/3]">
                      <p className="text-[hsl(from_var(--accent-color)_h_s_100%)] font-bold text-base sm:text-xl leading-tight">
                        Foco Total no Usuário.
                      </p>
                    </div>
                  </div>

                  {/* Coluna 2 */}
                  <div className="space-y-4 pt-6 sm:pt-12">
                    <div className="rounded-3xl bg-[hsl(from_var(--base-color)_h_s_l_/_0.5)] p-6 flex items-start aspect-[4/3]">
                      <p className="text-[hsl(from_var(--text-color)_h_s_l)] font-bold text-base sm:text-xl leading-tight">
                        Privacidade por Design.
                      </p>
                    </div>

                    <div className="rounded-3xl bg-[hsl(from_var(--text-color)_h_s_l_/_0.05)]
                            border border-[hsl(from_var(--text-color)_h_s_l_/_0.1)]
                            overflow-hidden flex items-center justify-center aspect-[4/3]">
                      <span className="text-[var(--text-color)] opacity-20 group-hover:scale-110 transition-transform duration-500 font-bold italic">
                        Inovação
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SEÇÃO 3: RECURSOS */}
        <section id="recursos" aria-labelledby="recursos-title" className="py-16 sm:py-24 w-full bg-[var(--base-color)]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            {/* Cabeçalho */}
            <div className="mb-12 text-left">
              <h2 id="recursos-title" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-[var(--text-color)] tracking-tight leading-[1.08]">
                Tecnologia de ponta para <br className="hidden md:block" /> sua comunicação.
              </h2>
              <div className="w-16 h-1.5 rounded-full bg-[var(--accent-color)]" />
            </div>

            {/* Grid de recursos */}
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {techs.map((tech, index) => (
                <li key={index} role="listitem" className="h-full">
                  <article
                    className="
              group flex flex-col h-full p-6 sm:p-8 rounded-2xl border
              bg-[hsl(from_var(--text-color)_h_s_l_/_0.03)]
              border-[hsl(from_var(--text-color)_h_s_l_/_0.1)]
              transition-all duration-300 motion-reduce:transition-none
              will-change-transform motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:shadow-lg
            "
                    aria-labelledby={`tech-title-${index}`}
                  >
                    {/* Ícone — decorativo */}
                    <div className="mb-4 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg
                            bg-[hsl(from_var(--accent-color)_h_s_l_/_0.15)] text-[var(--accent-color)] flex-shrink-0">
                      <span aria-hidden="true" className="w-full h-full flex items-center justify-center">{tech.icon}</span>
                    </div>

                    {/* Conteúdo do card */}
                    <header className="mb-2">
                      <h3 id={`tech-title-${index}`} className="text-base sm:text-lg font-semibold mb-1 text-[var(--text-color)]
                                                      text-[clamp(1rem,2.0vw,1.125rem)]">
                        {tech.title}
                      </h3>
                    </header>

                    <p className="text-sm sm:text-base text-[var(--text-color)] opacity-70 leading-relaxed mb-4 max-w-prose
                          text-[clamp(0.9rem,1.8vw,1rem)]">
                      {tech.desc}
                    </p>

                    {/* Spacer para empurrar qualquer CTA/rodapé para a base do card */}
                    <div className="mt-auto">
                      {/* exemplo de CTA/link opcional — com foco acessível */}
                      {/* <a href={tech.href} className="inline-block mt-2 text-sm font-medium text-[var(--accent-color)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent-color)]/25">Saiba mais →</a> */}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SEÇÃO 4: Serviços (refatorada para responsividade e acessibilidade) */}
        <section id="Serviços" className="py-12 sm:py-16 lg:py-24 w-full bg-[var(--base-color)]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            {/* Cabeçalho centralizado */}
            <header className="mb-12 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-[var(--text-color)] tracking-tight leading-[1.06]">
                Nossos Serviços
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-color)] opacity-70 max-w-2xl mx-auto">
                Soluções completas de comunicação projetadas para escalar o seu negócio e conectar pessoas.
              </p>
              <div className="w-20 h-1 rounded-full bg-[var(--accent-color)] mt-6 mx-auto" />
            </header>

            {/* Grid de Serviços: mobile-first */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {services.map((service, idx) => (
                /* Se o card for navegável, prefira <a href="..."> em vez de div */
                <article
                  key={idx}
                  className="group flex flex-col h-full p-6 sm:p-8 md:p-10 rounded-2xl border
                     bg-[hsl(from_var(--text-color)_h_s_l_/_0.02)]
                     border-[hsl(from_var(--text-color)_h_s_l_/_0.08)]
                     transition-transform duration-300 will-change-transform
                     motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:shadow-lg
                     focus-within:outline-none"
                  aria-roledescription="Serviço"
                  aria-labelledby={`service-title-${idx}`}
                >
                  {/* Ícone (decorativo) */}
                  <div className="mb-6 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg
                          bg-[var(--accent-color)] text-[hsl(from_var(--text-color)_h_s_100%)] flex-shrink-0">
                    <span aria-hidden="true" className="text-lg sm:text-xl">{service.icon}</span>
                  </div>

                  {/* Título */}
                  <h3 id={`service-title-${idx}`} className="text-lg sm:text-xl md:text-2xl font-bold mb-3 text-[var(--text-color)]
                                                      text-[clamp(1.125rem,2.2vw,1.375rem)] leading-tight">
                    {service.title}
                  </h3>

                  {/* Descrição */}
                  <p className="text-sm sm:text-base text-[var(--text-color)] opacity-70 leading-relaxed mb-4
                        text-[clamp(0.95rem,1.9vw,1rem)]">
                    {service.desc}
                  </p>

                  {/* Spacer: empurra o link para a base do card */}
                  <div className="mt-auto">
                    {/* Torne o "Saiba mais" acessível: visível no foco também */}
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 text-[var(--accent-color)] font-semibold
                         opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100
                         transition-opacity duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent-color)]/30
                         "
                      aria-label={`Saiba mais sobre ${service.title}`}
                    >
                      <span>Saiba mais</span>
                      <span className="text-xl" aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 5: Novidades (refatorada) */}
        <section id="Novidades" className="py-16 sm:py-24 w-full bg-[var(--base-color)]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            {/* Cabeçalho */}
            <div className="flex flex-col items-start mb-8 sm:mb-12">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4
                        bg-[hsl(from_var(--accent-color)_h_s_l_/_0.15)] text-[var(--accent-color)]">
                <Sparkles className="w-3 h-3" aria-hidden="true" /> Fique por dentro
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text-color)] tracking-tight leading-tight">
                Últimas Novidades
              </h2>
            </div>

            {/* Grid responsivo */}
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {news.map((item, index) => (
                <li key={index} className="h-full">
                  {/* Se a notícia for clicável, usar <a href="..."> para comportamento nativo */}
                  <a
                    href={item.href ?? '#'}
                    className="group block h-full rounded-3xl overflow-hidden border border-[hsl(from_var(--text-color)_h_s_l_/_0.08)]
                       bg-[hsl(from_var(--text-color)_h_s_l_/_0.02)] transition-all duration-300
                       motion-safe:group-hover:shadow-2xl motion-safe:group-hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent-color)]/20"
                    aria-labelledby={`news-title-${index}`}
                  >
                    {/* Thumbnail com proporção fixa (evita cortes estranhos em diferentes tamanhos) */}
                    <div className="relative w-full aspect-[16/9] bg-[hsl(from_var(--text-color)_h_s_l_/_0.05)]">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          priority={index < 3} /* preload os primeiros 2-3 thumbnails se quiser */
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-[var(--accent-color)] opacity-20">
                          <Sparkles size={72} aria-hidden="true" />
                        </div>
                      )}

                      {/* Tag (visível, mas não impede leitura) */}
                      <span className="absolute top-3 left-3 z-10 bg-[var(--base-color)] text-[var(--text-color)] text-[11px] font-bold px-3 py-1 rounded-lg">
                        {item.tag}
                      </span>
                    </div>

                    {/* Conteúdo do card */}
                    <div className="p-4 sm:p-6 flex flex-col h-full">
                      <div className="flex items-center gap-2 text-xs text-[var(--text-color)] opacity-60 mb-3">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <time dateTime={item.isoDate ?? item.date}>
                          {item.date}
                        </time>
                      </div>

                      <h3 id={`news-title-${index}`} className="text-lg sm:text-xl font-semibold mb-2 text-[var(--text-color)] group-hover:text-[var(--accent-color)] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[var(--text-color)] opacity-75 leading-relaxed mb-4 flex-grow
                            /* se disponível, use line-clamp para limitar linhas: line-clamp-3 */">
                        {item.desc}
                      </p>

                      {/* CTA / rodapé: sempre visível em mobile, aparece por hover/focus em desktop */}
                      <div className="mt-auto">
                        <span
                          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-color)]
                             opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100
                             transition-opacity duration-200"
                          aria-hidden={false}
                        >
                          Ler matéria completa
                          <ArrowUpRight className="w-4 h-4 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                        </span>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {/* Botão ver todas (centralizado) */}
            <div className="mt-10 sm:mt-12 flex justify-center">
              <button
                type="button"
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold border-2 border-[var(--accent-color)]
                   text-[var(--accent-color)] hover:bg-[var(--accent-color)] hover:text-[var(--base-color)]
                   transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent-color)]/25"
              >
                Ver todas as atualizações
              </button>
            </div>
          </div>
        </section>

        {/* SEÇÃO 6: Ofertas */}
        <section id="Ofertas" className="py-24 w-full bg-[var(--base-color)]">
          <div className="max-w-7xl mx-auto px-6">
            {/* Cabeçalho da Seção de Preços */}
            <div className="mb-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-color)] tracking-tight">
                Planos Flexíveis para Você
              </h2>
              <p className="text-[var(--text-color)] opacity-70 max-w-xl mx-auto">
                Escolha o plano que melhor se adapta às suas necessidades de comunicação. Mude a qualquer momento.
              </p>
            </div>

            {/* Grid de Cards de Preços */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`
                p-8 rounded-3xl border transition-all duration-300 relative h-full flex flex-col
                bg-[hsl(from_var(--text-color)_h_s_l_/_0.03)]
                border-[hsl(from_var(--text-color)_h_s_l_/_0.1)]
                ${plan.isPopular
                      // Destaque para o plano popular usando a accent-color
                      ? 'border-[var(--accent-color)] shadow-2xl shadow-[hsl(from_var(--accent-color)_h_s_l_/_0.2)] transform scale-105'
                      : 'hover:border-[var(--accent-color)]'
                    }
              `}
                >
                  {plan.isPopular && (
                    <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4">
                      <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold bg-[var(--accent-color)] text-[hsl(from_var(--text-color)_h_s_100%)] shadow-lg">
                        <Zap className="w-4 h-4" /> Popular
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold mb-2 text-[var(--text-color)]">
                    {plan.name}
                  </h3>
                  <p className="mb-6 opacity-70 text-[var(--text-color)]">{plan.description}</p>

                  <p className="text-5xl font-extrabold mb-8 text-[var(--text-color)]">
                    {plan.price}
                    {plan.price !== 'R$0' && <span className="text-lg font-normal opacity-50 ml-1">/mês</span>}
                  </p>

                  {/* Lista de Recursos */}
                  <ul className="space-y-4 mb-10 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-[var(--text-color)] opacity-80">
                        <CheckCircle className="w-5 h-5 text-[var(--accent-color)] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Botão de Ação do Plano */}
                  <button
                    className={`
                  w-full py-4 rounded-lg font-bold transition-all duration-300 
                  ${plan.isPopular
                        ? 'bg-[var(--accent-color)] text-[hsl(from_var(--text-color)_h_s_100%)] hover:bg-[hsl(from_var(--accent-color)_h_s_calc(l-10))] shadow-lg'
                        : 'border-2 border-[var(--accent-color)] text-[var(--accent-color)] hover:bg-[var(--accent-color)] hover:text-[hsl(from_var(--text-color)_h_s_100%)]'
                      }
                `}
                  >
                    {plan.name === 'Gratuito' ? 'Começar Gratuitamente' : 'Assinar Plano'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}