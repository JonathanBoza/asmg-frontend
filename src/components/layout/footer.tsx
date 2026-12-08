import Image from "next/image";
import { cacheLife } from "next/cache";
import {
  CodeXml,
  HandHeart,
  Headphones,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type FooterSection = {
  id: string;
  title: string;
  icon: LucideIcon;
  items: readonly string[];
};

const footerSections: readonly FooterSection[] = [
  {
    id: "institucional",
    title: "Institucional",
    icon: Layers,
    items: [
      "Sobre a ASMG",
      "Nossa História",
      "Diretoria",
      "Estatuto Social",
      "Identidade Visual",
      "Trabalhe Conosco",
      "Museu Virtual",
    ],
  },
  {
    id: "servicos",
    title: "Serviços",
    icon: HandHeart,
    items: [
      "Assistência Social",
      "Fonoaudiologia",
      "Psicologia",
      "Esportes",
      "Agenda Social",
    ],
  },
  {
    id: "informacoes-legais",
    title: "Informações Legais",
    icon: ShieldCheck,
    items: [
      "Política de Privacidade",
      "Termos de Uso",
      "Política de Segurança",
      "LGPD",
      "Transparência",
    ],
  },
];

const contactItems: readonly {
  label: string;
  icon: LucideIcon;
  href?: string;
}[] = [
  { label: "Onde estamos", icon: MapPin },
  {
    label: "contato@asmg.org.br",
    icon: Mail,
    href: "mailto:contato@asmg.org.br",
  },
  { label: "Central de Atendimento", icon: Headphones },
  { label: "Fale Conosco", icon: MessageCircle },
];

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="mt-auto border-t-[3px] border-[var(--asmg-yellow)] bg-[#212529] text-white">
      <div className="mx-auto w-full max-w-[80rem] px-6 py-10 sm:px-10 lg:px-24 lg:py-12">
        <nav
          aria-label="Navegação do rodapé"
          className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-8"
        >
          {footerSections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.id}
                aria-labelledby={`footer-${section.id}`}
                className="lg:w-max lg:shrink-0"
              >
                <div className="flex items-center gap-3 text-[var(--asmg-yellow)]">
                  <Icon aria-hidden="true" className="size-[22px] shrink-0" strokeWidth={1.9} />
                  <h2
                    className="text-base font-bold sm:text-lg"
                    id={`footer-${section.id}`}
                  >
                    {section.title}
                  </h2>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm leading-5 text-white/80">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            );
          })}

          <section aria-labelledby="footer-contato" className="lg:w-max lg:shrink-0">
            <div className="flex items-center gap-3 text-[var(--asmg-yellow)]">
              <Mail aria-hidden="true" className="size-[22px] shrink-0" strokeWidth={1.9} />
              <h2 className="text-base font-bold sm:text-lg" id="footer-contato">
                Contato
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-5 text-white/80">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.9} />
                    <span>{item.label}</span>
                  </>
                );

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        className="inline-flex items-center gap-3 rounded-sm text-white/90 underline-offset-4 transition-colors hover:text-[var(--asmg-yellow)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--asmg-yellow)] motion-reduce:transition-none"
                        href={item.href}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className="flex items-center gap-3">{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </nav>

        <div className="mt-9 border-t border-white/30 pt-8 text-center">
          <Image
            alt="Logotipo da Associação dos Surdos de Minas Gerais"
            className="mx-auto h-[86px] w-auto object-contain"
            height={100}
            src="/assets/img/logo_asmg.png"
            width={90}
          />
          <p className="mt-4 text-sm font-bold tracking-[0.02em] text-white sm:text-base">
            ASSOCIAÇÃO DOS SURDOS DE MINAS GERAIS
          </p>
          <p className="mt-2 text-sm text-white/75">
            Fundada em 30 de abril de 1956 <span aria-hidden="true">•</span>{" "}
            CNPJ: 16.593.824/0001-52
          </p>
        </div>

        <div className="mt-8 border-t border-white/30 pt-5">
          <div className="flex flex-col items-center justify-center gap-3 text-center text-xs text-white/70 sm:flex-row sm:gap-5 sm:text-[13px]">
            <p className="flex items-center gap-2">
              <CodeXml aria-hidden="true" className="size-4 text-[var(--asmg-yellow)]" />
              <span>
                Desenvolvido por <strong className="font-semibold text-white">Camila</strong>.
              </span>
            </p>
            <span aria-hidden="true" className="hidden h-5 w-px bg-white/35 sm:block" />
            <p>
              © {currentYear} Associação dos Surdos de Minas Gerais. Todos os direitos
              reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
