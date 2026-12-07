"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Activity,
  ChartNoAxesCombined,
  Handshake,
  Quote,
  UserRound,
  UserRoundCog,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type DirectorProfile = {
  id: string;
  role: string;
  name: string;
  image: string;
  imageAlt: string;
  message: string | null;
  description: readonly string[];
  icon: LucideIcon;
};

const pendingProfileDescription = [
  "Informações biográficas e mensagens oficiais deste integrante ainda não fornecidas.",
];

const presidentProfile: DirectorProfile = {
  id: "president",
  role: "Presidente",
  name: "Igor Valério Rodrigues",
  image: "/assets/img/perfils/azul-igor.png",
  imageAlt: "Igor Valério Rodrigues, presidente da ASMG",
  icon: UserRound,
  message:
    "Trabalhamos para fortalecer cada vez mais a comunidade surda mineira, promovendo inclusão e cidadania.",
  description: [
    "A ASMG, sob a liderança de nosso presidente, tem se dedicado incansavelmente para representar e fortalecer os interesses da comunidade surda em Minas Gerais. Com anos de experiência e comprometimento, trabalhamos para garantir que cada pessoa surda tenha voz, espaço e oportunidades para crescer.",
    "Nossa associação é reconhecida como referência na luta pelos direitos das pessoas com deficiência auditiva, sempre trabalhando em parceria com instituições públicas e privadas para construir uma sociedade mais inclusiva e acessível para todos.",
  ],
};

const directors: readonly DirectorProfile[] = [
  presidentProfile,
  {
    id: "vice-president",
    role: "Vice-Presidente",
    name: "Maurício Dornelas",
    image: "/assets/img/perfils/azul-mauricio.png",
    imageAlt: "Maurício Dornelas, vice-presidente da ASMG",
    icon: UsersRound,
    message: null,
    description: pendingProfileDescription,
  },
  {
    id: "administrative-director",
    role: "Diretora Administrativa",
    name: "Roberta Pessoa",
    image: "/assets/img/perfils/azul-roberta.png",
    imageAlt: "Roberta Pessoa, diretora administrativa da ASMG",
    icon: UserRoundCog,
    message: null,
    description: pendingProfileDescription,
  },
  {
    id: "finance-director",
    role: "Diretor Financeiro",
    name: "Eude Estanislao",
    image: "/assets/img/perfils/azul-eude.png",
    imageAlt: "Eude Estanislao, diretor financeiro da ASMG",
    icon: ChartNoAxesCombined,
    message: null,
    description: pendingProfileDescription,
  },
  {
    id: "sports-director",
    role: "Diretor de esportes",
    name: "Wander Júnior",
    image: "/assets/img/perfils/azul-wander.png",
    imageAlt: "Wander Júnior, diretor de esportes da ASMG",
    icon: Activity,
    message: null,
    description: pendingProfileDescription,
  },
  {
    id: "director-advisor",
    role: "Assessor da Diretoria",
    name: "Célio Castro",
    image: "/assets/img/perfils/azul-celio.png",
    imageAlt: "Célio Castro, assessor da diretoria da ASMG",
    icon: Handshake,
    message: null,
    description: pendingProfileDescription,
  },
];

export function Directors() {
  const [selectedProfileId, setSelectedProfileId] = useState(
    presidentProfile.id,
  );
  const selectedProfile =
    directors.find((director) => director.id === selectedProfileId) ??
    presidentProfile;

  return (
    <section
      aria-label="Diretoria da ASMG"
      className="relative -mt-16 bg-[var(--asmg-gray)]"
    >
      <div className="relative mx-auto w-full max-w-[80rem] px-14 pb-14 sm:px-16 sm:pb-16 lg:px-24">
        <article className="grid overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-36px_rgba(0,38,108,0.38)] md:grid-cols-[minmax(19rem,1fr)_2fr]">
          <figure className="relative aspect-square overflow-hidden bg-[var(--asmg-blue)] md:aspect-auto md:min-h-[30rem] md:border-r md:border-[var(--asmg-blue)]/10">
            <Image
              key={selectedProfile.id}
              alt={selectedProfile.imageAlt}
              className="president-image motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
              fill
              quality={100}
              sizes="(min-width: 1280px) 363px, (min-width: 768px) 33vw, calc(100vw - 112px)"
              src={selectedProfile.image}
            />
          </figure>

          <div
            key={selectedProfile.id}
            aria-atomic="true"
            aria-live="polite"
            className="flex min-h-0 flex-col justify-start p-5 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 sm:p-7 md:min-h-[38rem] lg:p-9 xl:min-h-[32rem] xl:p-10"
          >
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--asmg-blue)] uppercase">
              {selectedProfile.role}
            </p>
            <h2 className="mt-2 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[var(--asmg-navy)] sm:text-3xl lg:text-[2rem]">
              {selectedProfile.name}
            </h2>

            {selectedProfile.message ? (
              <blockquote className="mt-6 rounded-xl bg-[var(--asmg-blue)]/[0.055] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <Quote
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-[var(--asmg-blue)]/70"
                  />
                  <p className="text-sm leading-relaxed font-medium text-[var(--asmg-navy)] italic sm:text-base lg:text-lg">
                    “{selectedProfile.message}”
                  </p>
                </div>
              </blockquote>
            ) : (
              <div className="mt-6 flex items-start gap-3 rounded-xl bg-[var(--asmg-blue)]/[0.055] p-4 sm:p-5">
                <Quote
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-[var(--asmg-blue)]/70"
                />
                <p className="text-sm leading-relaxed font-medium text-[var(--asmg-navy)] sm:text-base">
                  Mensagem oficial não fornecida.
                </p>
              </div>
            )}

            <div className="mt-6 max-w-[68ch] space-y-4 text-sm leading-[1.7] text-[var(--asmg-text)] sm:text-base lg:text-lg lg:leading-[1.65]">
              {selectedProfile.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>

        <div
          aria-label="Selecionar integrante da diretoria"
          className="mt-4 grid grid-cols-1 gap-2 rounded-2xl border border-border/70 bg-white/70 p-2 shadow-[0_12px_30px_-24px_rgba(0,38,108,0.45)] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
          role="group"
        >
          {directors.map((director) => {
            const isSelected = director.id === selectedProfile.id;
            const Icon = director.icon;

            return (
              <Button
                key={director.id}
                aria-label={`${director.role}: ${director.name}`}
                aria-pressed={isSelected}
                className={`group h-12 w-full justify-start gap-2 rounded-xl border px-3 text-left text-sm leading-tight font-semibold whitespace-normal shadow-none transition-[color,background-color,border-color,box-shadow,transform] duration-200 focus-visible:ring-[var(--asmg-yellow)] active:translate-y-px xl:h-14 xl:px-2 ${
                  isSelected
                    ? "border-[var(--asmg-blue)] bg-[var(--asmg-blue)] text-white shadow-[0_8px_18px_-10px_var(--asmg-blue)] hover:bg-[var(--asmg-navy)] hover:text-white"
                    : "border-transparent bg-transparent text-[var(--asmg-blue)] hover:border-[var(--asmg-blue)]/15 hover:bg-[var(--asmg-blue)]/[0.06] hover:text-[var(--asmg-navy)]"
                }`}
                onClick={() => setSelectedProfileId(director.id)}
                type="button"
                variant="outline"
              >
                <span
                  aria-hidden="true"
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                    isSelected
                      ? "bg-white/15 text-white"
                      : "bg-[var(--asmg-blue)]/10 text-[var(--asmg-blue)] group-hover:bg-[var(--asmg-blue)] group-hover:text-white"
                  }`}
                >
                  <Icon className="size-4" strokeWidth={2} />
                </span>
                <span className="min-w-0 text-balance">{director.role}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
