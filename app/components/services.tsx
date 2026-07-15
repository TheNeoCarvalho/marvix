import { Reveal } from "./reveal";

const services = [
  {
    num: "/01",
    title: "Desenvolvimento de produtos digitais",
    text: "Plataformas, sistemas e aplicações sob medida, projetadas para escalar com o seu negócio e integrar-se ao seu ecossistema.",
  },
  {
    num: "/02",
    title: "Automação de processos",
    text: "Eliminamos gargalos operacionais com automação inteligente — reduzindo custos, erros e tempo de execução.",
  },
  {
    num: "/03",
    title: "Estratégia de crescimento",
    text: "Dados e tecnologia a serviço da progressão financeira: decisões orientadas por métricas para multiplicar resultados.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-28 max-md:py-20 bg-marvix-surface">
      <div className="w-[min(1140px,92%)] mx-auto">
        <Reveal className="max-w-2xl mb-16">
          <span className="text-xs font-bold tracking-[0.14em] uppercase text-marvix-blue mb-3.5 block">
            O que fazemos
          </span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-tight text-marvix-navy mb-4">
            Soluções tecnológicas que aumentam seu capital
          </h2>
          <p className="text-marvix-gray text-lg">
            Do diagnóstico à escala: tecnologia como alavanca de crescimento para empreendedores.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-7">
          {services.map((s, idx) => (
            <Reveal key={s.title} delay={idx * 120}>
              <article className="flex flex-col gap-3.5 h-full rounded-[20px] p-8 bg-white border border-[#e6ecf6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(8,37,94,0.10)]">
                <span className="text-xs font-bold text-marvix-green tracking-[0.1em]">{s.num}</span>
                <h3 className="text-lg font-bold text-marvix-navy tracking-tight">{s.title}</h3>
                <p className="text-marvix-gray text-sm leading-relaxed flex-1">{s.text}</p>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-1.5 text-marvix-blue text-sm font-semibold hover:gap-2.5 transition-all"
                >
                  Saiba mais <span aria-hidden="true">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
