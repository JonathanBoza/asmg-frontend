import Image from "next/image";
import Link from "next/link";

type HeaderBrandProps = {
  compact?: boolean;
  markOnly?: boolean;
};

export function HeaderBrand({
  compact = false,
  markOnly = false,
}: HeaderBrandProps) {
  return (
    <Link
      href="/"
      aria-label="ASMG — Associação dos Surdos de Minas Gerais, página inicial"
      className={`flex min-w-0 shrink-0 items-center rounded-sm text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--asmg-yellow)] ${
        markOnly ? "justify-center" : "gap-3"
      }`}
    >
      <Image
        src="/assets/img/logo_asmg.png"
        alt="Brasão da Associação dos Surdos de Minas Gerais"
        width={300}
        height={350}
        priority
        className={`shrink-0 object-contain ${
          markOnly
            ? "h-[4rem] w-[3.5rem]"
            : "h-[3.75rem] w-[3.25rem]"
        }`}
      />
      {!markOnly && (
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="text-xl font-bold tracking-[0.04em] sm:text-[1.35rem]">
            ASMG
          </span>
          {!compact && (
            <span className="mt-1 flex flex-col text-xs font-medium leading-snug text-white/90 sm:text-[0.8125rem]">
              <span>Associação dos Surdos</span>
              <span>de Minas Gerais</span>
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
