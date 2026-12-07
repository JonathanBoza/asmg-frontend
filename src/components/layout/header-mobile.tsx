import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, LockKeyhole, Menu, X } from "lucide-react";
import { mobileNavigation } from "@/config/navigation";
import { HeaderBrand } from "@/components/layout/header-brand";
import { HeaderSearch } from "@/components/layout/header-search";
import { HeaderSocialLinks } from "@/components/layout/header-social-links";
import { NavigationEntryLabel } from "@/components/layout/navigation-entry-label";

export function HeaderMobile() {
  return (
    <Dialog.Root>
      <div className="xl:hidden">
        <div className="bg-[#041B48] text-white">
          <div className="mx-auto flex min-h-11 w-full max-w-[1600px] items-center justify-between gap-2 px-2 py-1 sm:gap-3 sm:px-6">
            <HeaderSocialLinks compact />
            <div className="flex shrink-0 items-center gap-1.5">
              <HeaderSearch compact />
              <Dialog.Trigger
                aria-label="Abrir navegação da Área Restrita"
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--asmg-yellow)] px-2 text-xs font-semibold text-[var(--asmg-navy)] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-yellow)] motion-reduce:transition-none sm:px-3 sm:text-sm"
              >
                <LockKeyhole aria-hidden="true" className="size-4 shrink-0" />
                <span>Área Restrita</span>
              </Dialog.Trigger>
            </div>
          </div>
        </div>

        <div className="bg-[var(--asmg-blue)]">
          <div className="mx-auto grid min-h-[5.25rem] w-full max-w-[1600px] grid-cols-[2.75rem_1fr_2.75rem] items-center px-4 py-2 sm:px-6">
            <span aria-hidden="true" className="size-11" />
            <div className="flex justify-center">
              <HeaderBrand markOnly />
            </div>
            <Dialog.Trigger
              aria-label="Abrir menu de navegação"
              className="inline-flex size-11 items-center justify-center justify-self-end rounded-lg text-white transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-yellow)] motion-reduce:transition-none"
            >
              <Menu aria-hidden="true" className="size-6" />
            </Dialog.Trigger>
          </div>
        </div>
      </div>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[var(--asmg-navy)]/55 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex h-dvh w-[min(25rem,calc(100vw-1rem))] flex-col overflow-hidden bg-[var(--asmg-white)] text-[var(--asmg-text)] shadow-2xl shadow-[var(--asmg-navy)]/20 outline-none transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none">
          <div className="flex min-h-[5rem] items-center justify-between gap-4 border-b border-[var(--asmg-blue)]/15 px-5">
            <div className="flex flex-col">
              <Dialog.Title className="text-lg font-bold text-[var(--asmg-navy)]">
                Navegação
              </Dialog.Title>
              <Dialog.Description className="text-sm text-[var(--asmg-text)]/75">
                Associação dos Surdos de Minas Gerais
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Fechar menu de navegação"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-[var(--asmg-navy)] hover:bg-[var(--asmg-gray)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-blue)]"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <nav
            aria-label="Navegação pública"
            className="min-h-0 flex-1 overflow-y-auto px-4 py-3"
          >
            <Accordion.Root className="flex flex-col gap-1">
              {mobileNavigation.map((section) => {
                const Icon = section.icon;

                return (
                  <Accordion.Item key={section.label}>
                    <Accordion.Header>
                      <Accordion.Trigger
                        className={`group flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asmg-blue)] motion-reduce:transition-none ${
                          section.restricted
                            ? "bg-[var(--asmg-yellow)] text-[var(--asmg-navy)] hover:bg-[#f5dc00]"
                            : "text-[var(--asmg-navy)] hover:bg-[var(--asmg-gray)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <Icon
                            aria-hidden="true"
                            className="size-[1.125rem] shrink-0"
                          />
                          <span>{section.label}</span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 shrink-0 transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
                      <ul className="m-0 flex list-none flex-col gap-1 px-2 py-2">
                        {section.destinations.map((destination) => (
                          <li key={destination.label}>
                            {destination.status === "available" ? (
                              <Dialog.Close
                                render={<Link href={destination.href} />}
                                className="block rounded-md px-3 py-2.5 text-sm text-[var(--asmg-text)] hover:bg-[var(--asmg-gray)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--asmg-blue)]"
                              >
                                <NavigationEntryLabel
                                  destination={destination}
                                />
                              </Dialog.Close>
                            ) : (
                              <span className="block rounded-md px-3 py-2.5 text-sm text-[var(--asmg-text)]">
                                <NavigationEntryLabel
                                  destination={destination}
                                />
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </Accordion.Panel>
                  </Accordion.Item>
                );
              })}
            </Accordion.Root>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
