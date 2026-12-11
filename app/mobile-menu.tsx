"use client";

import { useState } from "react";

type Item = { href: string; label: string; external?: boolean };

export function MobileMenu({ items, openLabel, closeLabel }: { items: Item[]; openLabel: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span>
      </button>
      {open && (
        <nav id="mobile-menu-panel" className="mobile-menu-panel" aria-label={openLabel} onClick={() => setOpen(false)}>
          {items.map((item) => (
            <a key={item.href} href={item.href} {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}>{item.label}</a>
          ))}
        </nav>
      )}
    </div>
  );
}
