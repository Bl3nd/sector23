import NextLink from "next/link";

import type { NavigationMenuLinkProps } from "@/registry/sector23/ui/navigation-menu";

import {
  NavigationMenu,
  NavigationMenuArrow,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/registry/sector23/ui/navigation-menu";

export function NavigationMenuDefaultVariant() {
  return (
    <NavigationMenu variant="default">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            Product
            <NavigationMenuIcon />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid list-none grid-cols-1 sm:grid-cols-2">
              <li>
                <Link href="#analytics">
                  <h3>Analytics</h3>
                  <p className="font-normal text-muted-foreground">
                    Track real-time traffic and conversion metrics.
                  </p>
                </Link>
              </li>
              <li>
                <Link href="#automations">
                  <h3>Automations</h3>
                  <p className="font-normal text-muted-foreground">
                    Trigger workflows from webhooks and schedules.
                  </p>
                </Link>
              </li>
              <li>
                <Link href="#integrations">
                  <h3>Integrations</h3>
                  <p className="font-normal text-muted-foreground">
                    Connect your existing tools and data sources.
                  </p>
                </Link>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>
            Resources
            <NavigationMenuIcon />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="flex list-none flex-col justify-center">
              <li>
                <Link href="#documentation">
                  <h3>Documentation</h3>
                  <p className="font-normal text-muted-foreground">
                    Guides, API references, and SDK examples.
                  </p>
                </Link>
              </li>
              <li>
                <Link href="#changelog">
                  <h3>Changelog</h3>
                  <p className="font-normal text-muted-foreground">
                    Recent improvements and platform updates.
                  </p>
                </Link>
              </li>
              <li>
                <Link href="#status">
                  <h3>Status</h3>
                  <p className="font-normal text-muted-foreground">
                    Live uptime monitoring and incident history.
                  </p>
                </Link>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href="#pricing">Pricing</Link>
        </NavigationMenuItem>
      </NavigationMenuList>

      <NavigationMenuPortal>
        <NavigationMenuPositioner>
          <NavigationMenuPopup>
            <NavigationMenuArrow />
            <NavigationMenuViewport />
          </NavigationMenuPopup>
        </NavigationMenuPositioner>
      </NavigationMenuPortal>
    </NavigationMenu>
  );
}

function Link(props: NavigationMenuLinkProps) {
  return <NavigationMenuLink render={<NextLink href={props.href ?? ""} />} {...props} />;
}
