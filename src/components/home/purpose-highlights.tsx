import {
  ArrowRight,
  CalendarDays,
  Eye,
  HeartHandshake,
  Newspaper,
  Target,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights: readonly {
  title: string;
  description: string;
  action: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Eventos",
    description: "Confira nossa agenda de eventos culturais, esportivos e sociais.",
    action: "Programação",
    icon: CalendarDays,
  },
  {
    title: "Esportes",
    description: "Acompanhe as competições e atividades esportivas.",
    action: "Saiba mais",
    icon: Trophy,
  },
  {
    title: "Notícias",
    description: "Fique por dentro das novidades da comunidade surda.",
    action: "Saiba mais",
    icon: Newspaper,
  },
];

export function PurposeHighlights() {
  return (
    <section
      aria-labelledby="purpose-title"
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[80rem] px-14 sm:px-16 lg:px-24">
        <div className="w-full text-center">
          <h2
            className="text-3xl leading-tight font-bold tracking-[-0.025em] text-[var(--asmg-navy)] sm:text-4xl"
            id="purpose-title"
          >
            Missão, visão e valores
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-10 rounded-full bg-[var(--asmg-yellow)]"
          />
          <p className="mt-5 w-full text-base leading-relaxed text-[var(--asmg-text)]/75 sm:text-lg">
            Os princípios que orientam a atuação da ASMG e fortalecem nosso
            compromisso com a comunidade surda mineira.
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl bg-[var(--asmg-gray)] shadow-[0_24px_60px_-40px_rgba(0,38,108,0.35)] lg:grid-cols-2">
          <article className="relative flex min-h-72 flex-col items-center overflow-hidden bg-[var(--asmg-navy)] p-7 text-center text-white sm:p-9 lg:row-span-2 lg:min-h-[31rem] lg:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-20 -bottom-24 size-72 rounded-full border border-white/10"
            />
            <div className="relative flex size-12 items-center justify-center rounded-xl bg-[var(--asmg-yellow)] text-[var(--asmg-navy)]">
              <Target aria-hidden="true" className="size-6" strokeWidth={2} />
            </div>
            <h3 className="relative mt-4 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Missão
            </h3>
            <div className="relative mt-8 aspect-video w-full max-w-lg overflow-hidden rounded-xl border border-white/50 bg-black/20 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.75)]">
              <iframe
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
                src="https://player.vimeo.com/video/1073522127?title=0&byline=0&portrait=0"
                title="Vídeo institucional da missão da ASMG"
              />
            </div>
            <div className="relative mt-6 max-w-lg">
              <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                Promover a inclusão social através de atendimento especializado e
                ações afirmativas para pessoas com deficiência auditiva.
              </p>
            </div>
          </article>

          <article className="flex flex-col items-center justify-center border-b border-[var(--asmg-blue)]/10 p-7 text-center sm:p-9 lg:p-10">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--asmg-blue)]/10 text-[var(--asmg-blue)]">
              <Eye aria-hidden="true" className="size-5" />
            </div>
            <div className="mt-4 max-w-md">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--asmg-navy)] sm:text-2xl">
                Visão
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--asmg-text)]/75 sm:text-lg">
                Ser referência em inclusão social e excelência no atendimento à
                comunidade surda de Minas Gerais.
              </p>
            </div>
          </article>

          <article className="flex flex-col items-center justify-center p-7 text-center sm:p-9 lg:p-10">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--asmg-yellow)] text-[var(--asmg-navy)]">
              <HeartHandshake aria-hidden="true" className="size-5" />
            </div>
            <div className="mt-4 max-w-md">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--asmg-navy)] sm:text-2xl">
                Valores
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--asmg-text)]/75 sm:text-lg">
                Respeito à diversidade, inclusão, cidadania, trabalho em equipe e
                ética como pilares fundamentais.
              </p>
            </div>
          </article>
        </div>

        <div className="mt-16 text-center sm:mt-20">
          <h2 className="text-3xl leading-tight font-bold tracking-[-0.025em] text-[var(--asmg-navy)] sm:text-4xl">
            Acompanhe a ASMG
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-10 rounded-full bg-[var(--asmg-yellow)]"
          />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          {highlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <article
                key={highlight.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-[var(--asmg-blue)]/15 bg-white text-center transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[var(--asmg-blue)]/35 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <div className="relative flex min-h-32 flex-col items-center justify-center overflow-hidden bg-[var(--asmg-navy)] px-6 py-6 text-white">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-14 size-36 rounded-full border border-white/10"
                  />
                  <div className="relative flex size-11 items-center justify-center rounded-xl bg-[var(--asmg-yellow)] text-[var(--asmg-navy)]">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={2}
                    />
                  </div>
                  <h3 className="relative mt-4 text-xl font-bold text-white">
                    {highlight.title}
                  </h3>
                </div>

                <div className="flex min-h-40 flex-1 flex-col items-center p-5 sm:p-6">
                  <p className="max-w-sm text-base leading-relaxed text-[var(--asmg-text)]/70">
                    {highlight.description}
                  </p>

                  <Button
                    aria-label={`${highlight.action} — ${highlight.title}`}
                    className="mt-6 h-10 w-fit gap-2 rounded-lg bg-[var(--asmg-blue)] px-4 text-sm text-white hover:bg-[var(--asmg-navy)] hover:text-white focus-visible:ring-[var(--asmg-yellow)] disabled:cursor-not-allowed disabled:bg-[var(--asmg-blue)] disabled:text-white disabled:opacity-100"
                    disabled
                    type="button"
                  >
                    {highlight.action}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
