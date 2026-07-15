import { Logo } from "./logo";

export function Footer() {
  const navigation = [
    { label: "Pilares", href: "#pilares" },
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
  ];

  const services = [
    { label: "Produtos digitais", href: "#servicos" },
    { label: "Automação", href: "#servicos" },
    { label: "Crescimento", href: "#servicos" },
  ];

  const contact = [
    { label: "contato@marvix.com.br", href: "mailto:contato@marvix.com.br" },
    { label: "Fale conosco", href: "#contato" },
  ];

  return (
    <footer className="bg-marvix-navy-deep text-white/60">
      <div className="w-[min(1140px,92%)] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/[0.08]">
          <div>
            <a href="#" className="flex items-center gap-2.5 no-underline" aria-label="Marvix">
              <Logo className="w-8 h-8" />
              <span className="text-lg font-semibold text-white">Marvix</span>
            </a>
            <p className="mt-3.5 text-sm max-w-[260px]">
              Solution Tech. Soluções tecnológicas B2B para eficiência e progressão de capital.
            </p>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2.5">
              {navigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 hover:text-marvix-green transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2.5">
              {services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 hover:text-marvix-green transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contato</h4>
            <ul className="space-y-2.5">
              {contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 hover:text-marvix-green transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between items-center gap-3 py-7 text-xs">
          <span>© 2026 Marvix. Todos os direitos reservados.</span>
          <span>Identidade visual por Peliē Estúdio</span>
        </div>
      </div>
    </footer>
  );
}
