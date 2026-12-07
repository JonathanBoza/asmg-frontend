import { Search } from "lucide-react";

type HeaderSearchProps = {
  compact?: boolean;
};

export function HeaderSearch({ compact = false }: HeaderSearchProps) {
  return (
    <label
      className={`relative block ${
        compact ? "w-20 min-[400px]:w-28 sm:w-36" : "w-full max-w-[22rem]"
      }`}
    >
      <span className="sr-only">
        Buscar no site. A pesquisa será habilitada em uma próxima etapa.
      </span>
      <input
        type="text"
        role="searchbox"
        placeholder={compact ? "Buscar" : "Buscar no site"}
        className={`w-full rounded-lg border bg-white text-[var(--asmg-text)] placeholder:text-[#626262] outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--asmg-yellow)] motion-reduce:transition-none ${
          compact
            ? "h-9 px-2 pr-7 text-xs border-white/40"
            : "h-10 px-3.5 pr-11 text-sm border-white/40"
        }`}
      />
      <Search
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[var(--asmg-navy)] ${
          compact ? "right-2 size-4" : "right-3.5 size-[1.125rem]"
        }`}
      />
    </label>
  );
}
