"use client";

import { ChevronRight } from "lucide-react";
import NextLink from "next/link";
import { useState } from "react";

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

export function NavigationMenuNestedInline() {
  const [activeCategory, setActiveCategory] = useState("platform");

  return (
    <NavigationMenu variant="ghost">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            Product
            <NavigationMenuIcon />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenu
              orientation="vertical"
              value={activeCategory}
              onValueChange={(value) => {
                if (value) {
                  setActiveCategory(value);
                }
              }}
            >
              <NavigationMenuList className="gap-1 border-b border-border pb-3 sm:w-44 sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
                <NavigationMenuItem value="platform">
                  <NavigationMenuTrigger className="w-full justify-between">
                    Platform
                    <NavigationMenuIcon className="data-popup-open:rotate-0">
                      <ChevronRight />
                    </NavigationMenuIcon>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-full p-1 sm:w-full">
                    <ul className="flex list-none flex-col items-stretch">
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

                <NavigationMenuItem value="developers">
                  <NavigationMenuTrigger className="w-full justify-between">
                    Developers
                    <NavigationMenuIcon className="data-popup-open:rotate-0">
                      <ChevronRight />
                    </NavigationMenuIcon>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-full p-1 sm:w-full">
                    <ul className="flex list-none flex-col items-stretch">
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

                <NavigationMenuItem value="security">
                  <NavigationMenuTrigger className="w-full justify-between">
                    Security
                    <NavigationMenuIcon className="data-popup-open:rotate-0">
                      <ChevronRight />
                    </NavigationMenuIcon>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-full p-1 sm:w-full">
                    <ul className="flex list-none flex-col items-stretch">
                      <li>
                        <Link href="#sso">
                          <h3>SSO &amp; SAML</h3>
                          <p className="font-normal text-muted-foreground">
                            Centralized identity and directory sync.
                          </p>
                        </Link>
                      </li>
                      <li>
                        <Link href="#audit-logs">
                          <h3>Audit Logs</h3>
                          <p className="font-normal text-muted-foreground">
                            Immutable records of workspace activity.
                          </p>
                        </Link>
                      </li>
                      <li>
                        <Link href="#compliance">
                          <h3>Compliance</h3>
                          <p className="font-normal text-muted-foreground">
                            SOC 2 Type II and GDPR documentation.
                          </p>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>

              <NavigationMenuViewport className="sm:w-64" />
            </NavigationMenu>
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
