import Image from "next/image";
import { Quote } from "lucide-react";

export function President() {
  return (
    <section
      aria-label="Mensagem da presidência da ASMG"
      className="relative -mt-16 bg-[var(--asmg-gray)]"
    >
      <div className="relative mx-auto w-full max-w-[80rem] px-14 pb-14 sm:px-16 sm:pb-16 lg:px-24">
        <article className="grid overflow-hidden rounded-2xl border border-border bg-white md:grid-cols-[1fr_2fr]">
          <figure className="relative aspect-square overflow-hidden bg-[var(--asmg-blue)] md:aspect-auto md:min-h-[30rem]">
            <Image
              alt="Igor Valério, presidente da ASMG"
              className="object-cover object-center"
              fill
              sizes="(min-width: 1280px) 363px, (min-width: 768px) 33vw, calc(100vw - 112px)"
              src="/assets/img/perfils/azul-igor.png"
            />
          </figure>

          <div className="flex flex-col justify-center p-3 sm:p-6 lg:p-8">
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--asmg-blue)] uppercase">
              Presidente
            </p>
            <h2 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.025em] text-[var(--asmg-navy)] sm:text-3xl">
              Igor Valério
            </h2>

            <blockquote className="mt-5 border-l-2 border-[var(--asmg-yellow)] pl-3 sm:mt-6 sm:pl-5">
              <div className="flex items-start gap-2">
                <Quote
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[var(--asmg-navy)]/55"
                />
                <p className="text-sm leading-relaxed text-[var(--asmg-text)] italic sm:text-base lg:text-lg">
                  “Trabalhamos para fortalecer cada vez mais a comunidade surda
                  mineira, promovendo inclusão e cidadania.”
                </p>
              </div>
            </blockquote>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--asmg-text)] sm:mt-6 sm:space-y-4 sm:text-base lg:text-lg">
              <p>
                A ASMG, sob a liderança de nosso presidente, tem se dedicado
                incansavelmente para representar e fortalecer os interesses da
                comunidade surda em Minas Gerais. Com anos de experiência e
                comprometimento, trabalhamos para garantir que cada pessoa surda
                tenha voz, espaço e oportunidades para crescer.
              </p>
              <p>
                Nossa associação é reconhecida como referência na luta pelos
                direitos das pessoas com deficiência auditiva, sempre
                trabalhando em parceria com instituições públicas e privadas
                para construir uma sociedade mais inclusiva e acessível para
                todos.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
