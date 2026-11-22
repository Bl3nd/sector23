"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  title: string;
  level: 2 | 3 | 4;
}

export function TableOfContents() {
  const pathname = usePathname();
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const container = document.getElementById("docs-content");
    if (!container) {
      setItems([]);
      setActiveId("");
      return;
    }

    const headingElements = Array.from(
      container.querySelectorAll<HTMLHeadingElement>("h2[id], h3[id], h4[id]"),
    );

    const nextItems: TocItem[] = headingElements
      .map((el) => ({
        id: el.id,
        title: el.textContent?.trim() ?? "",
        level: (el.tagName === "H3" ? 3 : el.tagName === "H4" ? 4 : 2) as 2 | 3 | 4,
      }))
      .filter((item) => item.id && item.title);

    setItems(nextItems);
    setActiveId(nextItems[0]?.id ?? "");

    if (headingElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "0px 0px -80% 0px",
        threshold: 0,
      },
    );

    for (const el of headingElements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <aside aria-label="Table of contents" className="hidden w-56 shrink-0 lg:block">
      {items.length > 0 ? (
        <nav className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <p className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            On this page
          </p>
          <ul className="space-y-1 border-l border-border text-sm">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={`mx-1 block rounded-sm border border-l border-transparent py-0.5 leading-snug text-muted-foreground transition-[color,border-color,box-shadow] outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 ${
                      item.level === 3 ? "pl-6" : item.level === 4 ? "pl-9" : "pl-3"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </aside>
  );
}
