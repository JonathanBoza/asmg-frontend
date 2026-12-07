"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Hand,
  Pause,
  Play,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const AUTOPLAY_DELAY = 6500;

const slides = [
  {
    category: "Institucional",
    title:
      "ASMG: uma associação dedicada à comunidade surda em Belo Horizonte.",
    description:
      "Nosso objetivo é acolher, incluir e fortalecer a cultura surda, com compromisso em educação, cidadania e acessibilidade em Minas Gerais.",
    icon: Building2,
    action: "Conheça nossa ASMG",
  },
  {
    category: "Esporte",
    title: "Esporte que conecta e fortalece nossa comunidade.",
    description:
      "A ASMG incentiva práticas esportivas para promover saúde, integração e oportunidades para a comunidade surda.",
    icon: Trophy,
  },
  {
    category: "Libras",
    title: "Libras: a língua que conecta e transforma realidades.",
    description:
      "A ASMG atua para expandir a Libras em todos os espaços, promovendo diálogo, cidadania e igualdade de oportunidades.",
    icon: Hand,
    action: "Entre em contato",
  },
] as const;

export function Banner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden);

    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || !isDocumentVisible) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isDocumentVisible, isHovered, isPlaying]);

  const showSlide = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const moveSlide = (direction: -1 | 1) => {
    setActiveIndex(
      (current) => (current + direction + slides.length) % slides.length,
    );
    setIsPlaying(false);
  };

  return (
    <section
      aria-label="Destaques institucionais da ASMG"
      aria-roledescription="carrossel"
      className="relative isolate h-[480px] w-full overflow-hidden bg-[var(--asmg-navy)] text-white max-[360px]:h-[560px] sm:h-[460px] lg:h-[480px]"
      onBlurCapture={() => setIsPlaying(false)}
      onFocusCapture={() => setIsPlaying(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          moveSlide(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          moveSlide(1);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          alt=""
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="/assets/img/banner/banner.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001947]/95 via-[#002266]/80 to-[#00297B]/55" />
      </div>

      <div
        aria-live={isPlaying ? "off" : "polite"}
        className="absolute inset-0"
        id="asmg-banner-slides"
      >
        {slides.map((slide, index) => {
          const Icon = slide.icon;
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.category}
              aria-hidden={!isActive}
              aria-label={`${index + 1} de ${slides.length}: ${slide.category}`}
              aria-roledescription="slide"
              className={`absolute inset-0 flex items-center transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              inert={!isActive}
              role="group"
            >
              <div className="mx-auto flex h-full w-full max-w-[80rem] items-center px-14 pb-16 sm:px-16 lg:px-24">
                <div className="max-w-4xl">
                  <div className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-[var(--asmg-yellow)] uppercase">
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span>{slide.category}</span>
                  </div>
                  <h1 className="max-w-4xl text-[1.75rem] leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
                    {slide.description}
                  </p>
                  {"action" in slide && (
                    <Button
                      aria-label={`${slide.action} (em breve)`}
                      className="mt-6 h-11 border-white/40 bg-white/10 px-5 text-white hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-100"
                      disabled
                      type="button"
                      variant="outline"
                    >
                      {slide.action}
                      <span className="ml-1 text-xs text-white/75">
                        Em breve
                      </span>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Button
        aria-controls="asmg-banner-slides"
        aria-label="Slide anterior"
        className="absolute top-1/2 left-2 z-20 size-11 -translate-y-1/2 border border-white/25 bg-[var(--asmg-navy)]/80 text-white shadow-lg shadow-[#00143D]/25 hover:bg-[var(--asmg-navy)] hover:text-white focus-visible:ring-[var(--asmg-yellow)] sm:left-4"
        onClick={() => moveSlide(-1)}
        size="icon-lg"
        type="button"
        variant="ghost"
      >
        <ArrowLeft aria-hidden="true" />
      </Button>

      <Button
        aria-controls="asmg-banner-slides"
        aria-label="Próximo slide"
        className="absolute top-1/2 right-2 z-20 size-11 -translate-y-1/2 border border-white/25 bg-[var(--asmg-navy)]/80 text-white shadow-lg shadow-[#00143D]/25 hover:bg-[var(--asmg-navy)] hover:text-white focus-visible:ring-[var(--asmg-yellow)] sm:right-4"
        onClick={() => moveSlide(1)}
        size="icon-lg"
        type="button"
        variant="ghost"
      >
        <ArrowRight aria-hidden="true" />
      </Button>

      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1">
        {slides.map((slide, index) => (
          <button
            key={slide.category}
            aria-current={index === activeIndex ? "true" : undefined}
            aria-label={`Mostrar destaque ${index + 1}: ${slide.category}`}
            aria-controls="asmg-banner-slides"
            className="inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-yellow)]"
            onClick={() => showSlide(index)}
            type="button"
          >
            <span
              aria-hidden="true"
              className={`h-2 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                index === activeIndex
                  ? "w-7 bg-[var(--asmg-yellow)]"
                  : "w-2 bg-white/75"
              }`}
            />
          </button>
        ))}

        <Button
          aria-label={
            isPlaying
              ? "Pausar reprodução automática"
              : "Reproduzir automaticamente"
          }
          aria-pressed={isPlaying}
          className="size-11 border border-white/25 bg-[var(--asmg-navy)]/80 text-white hover:bg-[var(--asmg-navy)] hover:text-white focus-visible:ring-[var(--asmg-yellow)]"
          onClick={() => setIsPlaying((playing) => !playing)}
          size="icon-lg"
          type="button"
          variant="ghost"
        >
          {isPlaying ? (
            <Pause aria-hidden="true" />
          ) : (
            <Play aria-hidden="true" />
          )}
        </Button>
      </div>
    </section>
  );
}
