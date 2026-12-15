import { ChevronRight } from "lucide-react";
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

export function NavigationMenuNestedSubmenu() {
  return (
    <NavigationMenu variant="ghost">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            Product
            <NavigationMenuIcon />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid list-none grid-cols-2 sm:grid-cols-[12rem_12rem]">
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
              <li>
                <NavigationMenu orientation="vertical">
                  <NavigationMenuList className="block">
                    <NavigationMenuItem>
                      <NavigationMenuTrigger className="block h-full w-full gap-0 p-2.5 text-left whitespace-normal">
                        <span>Developers</span>
                        <p className="font-normal text-muted-foreground">
                          APIs, webhooks, and SDK documentation.
                        </p>
                        <NavigationMenuIcon className="absolute top-1/2 right-1.5 -translate-y-1/2">
                          <ChevronRight />
                        </NavigationMenuIcon>
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="flex list-none flex-col justify-center">
                          <li>
                            <Link href="#api-reference">
                              <h3>API Reference</h3>
                              <p className="font-normal text-muted-foreground">
                                Endpoints, authentication, and rate limits.
                              </p>
                            </Link>
                          </li>
                          <li>
                            <Link href="#webhooks">
                              <h3>Webhooks</h3>
                              <p className="font-normal text-muted-foreground">
                                Subscribe to real-time workspace events.
                              </p>
                            </Link>
                          </li>
                          <li>
                            <Link href="#sdks">
                              <h3>SDKs</h3>
                              <p className="font-normal text-muted-foreground">
                                Official libraries for TypeScript, Python, and Go.
                              </p>
                            </Link>
                          </li>
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>

                  <NavigationMenuPortal>
                    <NavigationMenuPositioner side="right" align="end" alignOffset={-8}>
                      <NavigationMenuPopup>
                        <NavigationMenuViewport />
                      </NavigationMenuPopup>
                    </NavigationMenuPositioner>
                  </NavigationMenuPortal>
                </NavigationMenu>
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
        <NavigationMenuPositioner
          collisionAvoidance={{ side: "none" }}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
        >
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
