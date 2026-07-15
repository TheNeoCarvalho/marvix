import { Reveal } from "./reveal";

const steps = [
  {
    title: "Diagnóstico",
    text: "Mapeamos processos, gargalos e oportunidades de crescimento do seu negócio.",
  },
  {
    title: "Estratégia",
    text: "Definimos a solução tecnológica precisa para o seu objetivo de capital.",
  },
  {
    title: "Execução",
    text: "Desenvolvimento ágil com entregas contínuas e comunicação transparente.",
  },
  {
    title: "Escala",
    text: "Monitoramos resultados e otimizamos para multiplicar o retorno.",
  },
];

export function Process() {
  return (
    <section id="processo" className="py-28 max-md:py-20 bg-white">
      <div className="w-[min(1140px,92%)] mx-auto">
        <Reveal className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.14em] uppercase text-marvix-blue mb-3.5 block">
            Como trabalhamos
          </span>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-tight text-marvix-navy mb-4">
            Um processo claro, do início à escala
          </h2>
          <p className="text-marvix-gray text-lg">Método direto e sem ruído — cada etapa comunica eficiência.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <Reveal key={s.title} delay={idx * 100}>
              <article className="rounded-[20px] p-7 bg-marvix-surface border border-[#e6ecf6] h-full">
                <span
                  className={`inline-block text-xs font-bold text-white rounded-xl px-3 py-1.5 mb-5 ${
                    idx === 0
                      ? "bg-marvix-navy"
                      : idx === 1
                      ? "bg-marvix-blue"
                      : idx === 2
                      ? "bg-marvix-green text-marvix-navy-deep"
                      : "bg-gradient-to-r from-marvix-blue to-marvix-green"
                  }`}
                >
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-marvix-navy mb-2 tracking-tight">{s.title}</h3>
                <p className="text-marvix-gray text-sm leading-relaxed">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
