import { Camera, CirclePlay, MessageCircle } from "lucide-react";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/asmg.bh/",
    icon: Camera,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@asmgbh",
    icon: CirclePlay,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5531982724432",
    icon: MessageCircle,
  },
] as const;

type HeaderSocialLinksProps = {
  compact?: boolean;
};

export function HeaderSocialLinks({
  compact = false,
}: HeaderSocialLinksProps) {
  return (
    <ul className="m-0 flex list-none items-center gap-0 p-0">
      {socialLinks.map(({ label, href, icon: Icon }, index) => (
        <li
          key={label}
          className={
            index > 0
              ? "border-l border-white/25 pl-1 sm:pl-2"
              : undefined
          }
        >
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className={`inline-flex min-h-9 items-center gap-2 rounded-md text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-yellow)] motion-reduce:transition-none ${
              compact ? "px-0.5" : "px-2"
            }`}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {compact ? (
              <span className="sr-only">{label}</span>
            ) : (
              <span>{label}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
