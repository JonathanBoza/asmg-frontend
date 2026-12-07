import { HeaderDesktop } from "@/components/layout/header-desktop";
import { HeaderMobile } from "@/components/layout/header-mobile";

export function Header() {
  return (
    <header className="relative z-40 w-auto overflow-hidden border-b-[3px] border-[var(--asmg-yellow)] bg-[var(--asmg-blue)]">
      <HeaderDesktop />
      <HeaderMobile />
    </header>
  );
}
