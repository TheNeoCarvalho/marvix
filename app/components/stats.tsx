import { AnimatedCounter } from "./animated-counter";
import { Reveal } from "./reveal";

const stats = [
  { target: 98, suffix: "%", label: "Satisfação dos clientes" },
  { target: 120, suffix: "+", label: "Projetos entregues" },
  { target: 3.2, decimals: 1, suffix: "x", label: "ROI médio gerado" },
  { target: 41, prefix: "-", suffix: "%", label: "Redução no tempo de processos" },
];

export function Stats() {
  return (
    <section
      aria-label="Resultados em números"
      className="py-24 max-md:py-16 bg-[radial-gradient(700px_400px_at_15%_0%,rgba(27,95,234,0.3),transparent_60%),linear-gradient(135deg,#04132f,#08255e)] text-white"
    >
      <div className="w-[min(1140px,92%)] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((s, idx) => (
            <Reveal key={s.label} delay={idx * 100}>
              <div className="stat">
                <b className="block text-[clamp(2.2rem,4vw,3rem)] font-bold tracking-tight bg-gradient-to-r from-white to-marvix-blue-soft bg-clip-text text-transparent">
                  <AnimatedCounter
                    target={s.target}
                    decimals={s.decimals}
                    suffix={s.suffix}
                    prefix={s.prefix}
                  />
                </b>
                <span className="text-white/60 text-sm">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
