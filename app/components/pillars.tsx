import { Reveal } from "./reveal";

const pillars = [
  {
    title: "Inovação",
    text: "Tecnologia de ponta aplicada com propósito. Cada solução nasce para resolver um problema real do seu negócio — nada de complexidade desnecessária.",
    gradient: "from-marvix-navy to-marvix-navy-soft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 stroke-white">
        <path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1 3-6z" />
      </svg>
    ),
  },
  {
    title: "Confiabilidade",
    text: "Formas precisas e diretas, entregas consistentes. Construímos relações B2B sólidas com transparência em cada etapa do projeto.",
    gradient: "from-marvix-blue to-[#497fee]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 stroke-white">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Eficiência técnica",
    text: "Minimalismo que comunica: menos distração, mais performance. Processos otimizados que liberam sua equipe para o que gera valor.",
    gradient: "from-marvix-green to-[#3e8858]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 stroke-white">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
];

export function Pillars() {
  return (
    <section id="pilares" className="py-28 max-md:py-20 bg-white">
      <div className="w-[min(1140px,92%)] mx-auto">
        <Reveal className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.14em] uppercase text-marvix-blue mb-3.5 block">
            Nossos pilares
          </span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-tight text-marvix-navy mb-4">
            Estrutura tecnológica e progressão financeira
          </h2>
          <p className="text-marvix-gray text-lg">
            Unimos soluções precisas e visão de crescimento para traduzir eficiência em capital.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-7">
          {pillars.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 120}>
              <article className="group rounded-[20px] p-10 max-md:p-8 bg-marvix-surface border border-[#e6ecf6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(8,37,94,0.10)] hover:border-marvix-blue/25">
                <div
                  className={`w-14 h-14 rounded-[15px] grid place-items-center mb-6 bg-gradient-to-br ${p.gradient}`}
                >
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold text-marvix-navy mb-2.5 tracking-tight">{p.title}</h3>
                <p className="text-marvix-gray text-sm leading-relaxed">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
