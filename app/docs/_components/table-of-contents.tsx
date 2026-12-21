"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  title: string;
  level: 2 | 3 | 4;
}

interface TableOfContentsProps {
  items: TocItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(() => items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const headingElements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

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
  }, [items]);

  const currentActiveId = items.some((item) => item.id === activeId)
    ? activeId
    : (items[0]?.id ?? "");

  return (
    <aside aria-label="Table of contents" className="hidden w-56 shrink-0 lg:block">
      {items.length > 0 ? (
        <nav className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100dvh-var(--header-height)-3rem)] overflow-y-auto">
          <p className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            On this page
          </p>
          <ul className="space-y-1 border-l border-border text-sm">
            {items.map((item) => {
              const isActive = currentActiveId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={`mx-1 block truncate rounded-sm border border-l border-transparent py-0.5 leading-snug text-muted-foreground transition-[color,border-color,box-shadow] outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 ${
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
