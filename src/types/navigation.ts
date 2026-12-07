import type { LucideIcon } from "lucide-react";

export type NavigationDestination =
  | {
      label: string;
      status: "available";
      href: string;
    }
  | {
      label: string;
      status: "pending";
    };

export type NavigationSection = {
  label: string;
  icon: LucideIcon;
  destinations: readonly NavigationDestination[];
  restricted?: boolean;
};
