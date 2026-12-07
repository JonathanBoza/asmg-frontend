import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { navigation, restrictedNavigation } from "@/config/navigation";
import { HeaderBrand } from "@/components/layout/header-brand";
import { HeaderNavigationItem } from "@/components/layout/header-navigation-item";
import { HeaderSearch } from "@/components/layout/header-search";
import { HeaderSocialLinks } from "@/components/layout/header-social-links";

export function HeaderDesktop() {
  return (
    <div className="hidden xl:block">
      <NavigationMenu.Root
        aria-label="Navegação pública"
        className="block w-full"
      >
        <div className="bg-[#041B48] text-white">
          <div className="mx-auto flex min-h-14 w-full max-w-[1600px] items-center justify-between gap-6 px-6 py-2 2xl:px-10">
            <HeaderSocialLinks />

            <div className="flex items-center gap-3">
              <HeaderSearch />
              <NavigationMenu.List className="m-0 flex list-none items-center p-0">
                <HeaderNavigationItem section={restrictedNavigation} />
              </NavigationMenu.List>
            </div>
          </div>
        </div>

        <div className="bg-[var(--asmg-blue)]">
          <div
            className="mx-auto w-full px-4 py-3"
            style={{ maxWidth: "1120px" }}
          >
            <div className="grid min-h-[6.25rem] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-5">
              <NavigationMenu.List className="nav-left m-0 flex h-14 min-w-0 list-none items-center justify-center px-2 py-1">
                {navigation.left.map((section, index) => (
                  <HeaderNavigationItem
                    key={section.label}
                    section={section}
                    separated={index > 0}
                  />
                ))}
              </NavigationMenu.List>

              <div className="nav-brand relative z-10 flex justify-center">
                <HeaderBrand />
              </div>

              <NavigationMenu.List className="nav-right m-0 flex h-14 min-w-0 list-none items-center justify-center px-2 py-1">
                {navigation.right.map((section, index) => (
                  <HeaderNavigationItem
                    key={section.label}
                    section={section}
                    separated={index > 0}
                  />
                ))}
              </NavigationMenu.List>
            </div>
          </div>
        </div>

        <NavigationMenu.Portal>
          <NavigationMenu.Positioner
            sideOffset={8}
            collisionPadding={16}
            className="z-50 h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]"
          >
            <NavigationMenu.Popup className="relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-[var(--asmg-blue)]/10 bg-[var(--asmg-white)] text-[var(--asmg-text)] shadow-lg shadow-[var(--asmg-navy)]/15 outline-none transition-[opacity,transform,width,height] duration-150 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none">
              <NavigationMenu.Viewport className="h-full w-full" />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    </div>
  );
}
