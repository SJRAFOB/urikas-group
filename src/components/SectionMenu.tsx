"use client";

import type { SectionLink } from "./SiteHeader";

/** Liens de la page dans le menu mobile. Ferme le menu après un choix. */
export function SectionMenu({ links }: { links: SectionLink[] }) {
  return (
    <ul>
      {links.map(({ href, label }) => (
        <li key={href}>
          <a
            href={href}
            onClick={(event) => event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()}
            className="flex min-h-11 items-center font-semibold"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
