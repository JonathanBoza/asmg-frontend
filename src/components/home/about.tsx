import Image from "next/image";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section
      aria-label="Sobre a ASMG"
      className="relative isolate overflow-hidden bg-[var(--asmg-gray)]"
    >
      <div className="relative mx-auto w-full max-w-[80rem] px-14 pt-16 pb-28 sm:px-16 sm:pt-20 lg:px-24">
        <div className="grid items-center gap-8 rounded-2xl border border-border p-4 sm:p-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10 lg:gap-16 lg:p-8">
          <div className="relative z-10">
            <h2 className="max-w-xl text-3xl leading-tight font-bold tracking-[-0.025em] text-[var(--asmg-navy)] sm:text-4xl">
              Associação dos Surdos de Minas Gerais – ASMG
            </h2>

            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-[var(--asmg-blue)] sm:text-base">
              <MapPin aria-hidden="true" className="size-5 shrink-0" />
              <span>Belo Horizonte · Minas Gerais · Brasil</span>
            </p>

            <p className="mt-5 max-w-xl text-left text-base leading-relaxed text-[var(--asmg-text)] sm:text-lg">
              Há mais de 70 anos promovendo inclusão, cidadania e
              representatividade para a comunidade surda mineira.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:gap-2">
              <Button
                aria-label="Nossa História"
                className="h-12 w-full gap-2 rounded-md bg-[var(--asmg-blue)] px-5 text-white hover:bg-[var(--asmg-navy)] hover:text-white focus-visible:ring-[var(--asmg-yellow)] disabled:cursor-not-allowed disabled:opacity-100 sm:w-auto md:gap-1 md:px-3 md:text-xs xl:gap-2 xl:px-5 xl:text-sm"
                disabled
                type="button"
              >
                <span>Nossa História</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>

              <Button
                aria-label="Conheça a Diretoria"
                className="h-12 w-full gap-2 rounded-md border-[var(--asmg-blue)] bg-transparent px-5 text-[var(--asmg-blue)] hover:bg-[var(--asmg-blue)]/5 hover:text-[var(--asmg-blue)] focus-visible:ring-[var(--asmg-yellow)] disabled:cursor-not-allowed disabled:opacity-100 sm:w-auto md:gap-1 md:px-3 md:text-xs xl:gap-2 xl:px-5 xl:text-sm"
                disabled
                type="button"
                variant="outline"
              >
                <Users aria-hidden="true" className="size-4" />
                <span>Conheça a Diretoria</span>
              </Button>
            </div>
          </div>

          <figure className="relative z-10">
            <Image
              alt="Fotografia histórica da primeira reunião da ASMG, com quatro participantes reunidos sob o brasão da associação."
              className="h-auto w-full rounded-2xl border border-[var(--asmg-navy)]"
              height={1660}
              sizes="(min-width: 1280px) 410px, (min-width: 1024px) 32vw, (min-width: 768px) 36vw, (min-width: 640px) calc(100vw - 112px), calc(100vw - 160px)"
              src="/assets/img/slides/primeirareuniao.jpg"
              width={2500}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
