import { Reveal } from "./reveal";

export function Cta() {
  return (
    <section className="py-16 pb-28 max-md:pb-20" id="contato">
      <div className="w-[min(1140px,92%)] mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] px-14 py-20 max-md:px-7 max-md:py-14 text-center bg-[radial-gradient(600px_300px_at_90%_10%,rgba(82,181,117,0.25),transparent_60%),radial-gradient(500px_300px_at_5%_100%,rgba(27,95,234,0.35),transparent_60%),linear-gradient(135deg,#04132f,#08255e)] text-white">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-marvix-green-soft px-4 py-2 rounded-full border border-marvix-green/35 bg-marvix-green/10 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-marvix-green shadow-[0_0_10px_#52b575]" />
              Vamos conversar
            </span>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-tight text-white mb-4 max-w-2xl mx-auto">
              Pronto para acelerar processos e multiplicar resultados?
            </h2>
            <p className="text-white/70 max-w-md mx-auto mb-9">
              Conte-nos sobre o seu desafio. Respondemos em até 24 horas com um diagnóstico inicial.
            </p>
            <a
              href="mailto:contato@marvix.com.br"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold bg-marvix-green text-marvix-navy-deep shadow-[0_8px_24px_rgba(82,181,117,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(82,181,117,0.45)] transition-all"
            >
              contato@marvix.com.br
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
