import type { NavigationDestination } from "@/types/navigation";

type NavigationEntryLabelProps = {
  destination: NavigationDestination;
};

export function NavigationEntryLabel({
  destination,
}: NavigationEntryLabelProps) {
  return (
    <span className="flex min-w-0 items-center justify-between gap-4">
      <span>{destination.label}</span>
      {destination.status === "pending" && (
        <span className="shrink-0 rounded bg-[var(--asmg-gray)] px-2 py-1 text-[0.6875rem] font-medium text-[var(--asmg-navy)]">
          Em breve
        </span>
      )}
    </span>
  );
}
