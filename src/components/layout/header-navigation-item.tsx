import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { NavigationEntryLabel } from "@/components/layout/navigation-entry-label";
import type { NavigationSection } from "@/types/navigation";

type HeaderNavigationItemProps = {
  section: NavigationSection;
  separated?: boolean;
};

export function HeaderNavigationItem({
  section,
  separated = false,
}: HeaderNavigationItemProps) {
  const Icon = section.icon;

  return (
    <NavigationMenu.Item
      className={
        separated
          ? "nav-menu-separated"
          : undefined
      }
    >
      <NavigationMenu.Trigger
        className={`group flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-2.5 text-[0.8125rem] font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-yellow)] motion-reduce:transition-none ${
          section.restricted
            ? "min-h-10 bg-[var(--asmg-yellow)] text-[var(--asmg-navy)] hover:bg-white"
            : "text-white hover:bg-white/12 data-pressed:bg-white/15"
        }`}
      >
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        <span className="whitespace-nowrap">{section.label}</span>
        <NavigationMenu.Icon>
          <ChevronDown
            aria-hidden="true"
            className="size-3.5 shrink-0 transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
          />
        </NavigationMenu.Icon>
      </NavigationMenu.Trigger>

      <NavigationMenu.Content className="w-max min-w-60 max-w-[calc(100vw-2rem)] p-2">
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {section.destinations.map((destination) => (
            <li key={destination.label}>
              {destination.status === "available" ? (
                <NavigationMenu.Link
                  render={<Link href={destination.href} />}
                  className="block rounded-md px-3 py-2.5 text-sm text-[var(--asmg-text)] transition-colors hover:bg-[var(--asmg-gray)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--asmg-blue)]"
                >
                  <NavigationEntryLabel destination={destination} />
                </NavigationMenu.Link>
              ) : (
                <span className="block rounded-md px-3 py-2.5 text-sm text-[var(--asmg-text)]">
                  <NavigationEntryLabel destination={destination} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
}
