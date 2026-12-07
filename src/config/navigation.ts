import {
  Building2,
  CalendarDays,
  HandHeart,
  LockKeyhole,
  Users,
} from "lucide-react";
import type { NavigationSection } from "@/types/navigation";

const pending = (label: string) => ({ label, status: "pending" as const });

export const navigation: {
  left: readonly NavigationSection[];
  right: readonly NavigationSection[];
} = {
  left: [
    {
      label: "A Associação",
      icon: Users,
      destinations: [
        pending("Sobre a ASMG"),
        pending("Nossa história"),
        pending("Identidade visual"),
        pending("Contato"),
      ],
    },
    {
      label: "Eventos",
      icon: CalendarDays,
      destinations: [
        pending("Calendário"),
        pending("Próximos eventos"),
        pending("Esportes"),
      ],
    },
  ],
  right: [
    {
      label: "Institucional",
      icon: Building2,
      destinations: [
        pending("Diretoria"),
        pending("Conselho Fiscal"),
        pending("Estatuto"),
        pending("Documentos"),
        pending("Transparência"),
      ],
    },
    {
      label: "Atendimento Social",
      icon: HandHeart,
      destinations: [pending("Serviços"), pending("Solicitar atendimento")],
    },
  ],
};

export const restrictedNavigation: NavigationSection = {
  label: "Área Restrita",
  icon: LockKeyhole,
  restricted: true,
  destinations: [
    pending("Painel Administrativo"),
    pending("Área da Diretoria"),
    pending("Área do Associado"),
    pending("Área da Educação"),
    pending("Área do Instrutor de Libras"),
    pending("Área do Intérprete de Libras"),
  ],
};

export const mobileNavigation = [
  ...navigation.left,
  ...navigation.right,
  restrictedNavigation,
];
