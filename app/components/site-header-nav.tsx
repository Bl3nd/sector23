"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/registry/sector23/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/registry/sector23/ui/navigation-menu";
import {
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/sector23/ui/tooltip";

export interface HeaderNavLink {
  href: string;
  title: string;
  matchPrefix: string;
}

interface SiteHeaderNavProps {
  links: HeaderNavLink[];
}

export function SiteHeaderNav({ links }: SiteHeaderNavProps) {
  const pathname = usePathname();

  return (
    <NavigationMenu aria-label="Primary" variant="ghost" size="small">
      <NavigationMenuList className="gap-1">
        {links.map((link) => {
          const isActive =
            pathname === link.matchPrefix || pathname.startsWith(`${link.matchPrefix}/`);

          return (
            <NavigationMenuItem key={link.href} className="w-auto">
              <NavigationMenuLink
                active={isActive}
                render={<Link href={link.href} />}
                className="text-sm font-normal text-muted-foreground data-active:font-medium"
              >
                {link.title}
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          aria-label="Toggle theme"
          render={
            <Button
              variant="ghost"
              size="icon-small"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            />
          }
        >
          <Sun className="hidden dark:block" />
          <Moon className="dark:hidden" />
        </TooltipTrigger>
        <TooltipPortal>
          <TooltipPositioner>
            <TooltipPopup>
              <TooltipArrow />
              Toggle theme
            </TooltipPopup>
          </TooltipPositioner>
        </TooltipPortal>
      </Tooltip>
    </TooltipProvider>
  );
}
