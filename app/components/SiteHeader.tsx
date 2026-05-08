"use client";

import { useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Team" },
    { href: "#reviews", label: "Reviews" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: "oklch(16% 0.018 50)",
        borderColor: "oklch(28% 0.018 50)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-display tracking-tight"
          style={{
            color: "oklch(90% 0.018 75)",
            fontFamily: "var(--font-krona), sans-serif",
          }}
          aria-label="Yes! One Day Home Services home"
        >
          Yes!<span style={{ color: "oklch(72% 0.14 70)" }}>One Day</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-500 transition-colors duration-200"
              style={{
                color: "oklch(65% 0.015 55)",
                fontFamily: "var(--font-hanken), sans-serif",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(90% 0.018 75)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(65% 0.015 55)")
              }
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:4165232998"
            className="px-5 py-2 rounded text-sm font-600 transition-all duration-160"
            style={{
              backgroundColor: "oklch(72% 0.14 70)",
              color: "oklch(16% 0.018 50)",
              fontFamily: "var(--font-hanken), sans-serif",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "oklch(76% 0.15 70)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "oklch(72% 0.14 70)")
            }
          >
            (416) 523-2998
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2"
          aria-label="Toggle navigation"
          aria-expanded={open}
          style={{ color: "oklch(72% 0.14 70)" }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <>
                <line x1="17" y1="5" x2="5" y2="17" />
                <line x1="5" y1="5" x2="17" y2="17" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="19" y2="7" />
                <line x1="3" y1="15" x2="19" y2="15" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t px-6 py-5 flex flex-col gap-5"
          style={{
            backgroundColor: "oklch(20% 0.018 50)",
            borderColor: "oklch(28% 0.018 50)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-base font-500"
              style={{
                color: "oklch(80% 0.015 55)",
                fontFamily: "var(--font-hanken), sans-serif",
              }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:4165232998"
            className="mt-2 text-center py-3 text-sm font-600 rounded"
            style={{
              backgroundColor: "oklch(72% 0.14 70)",
              color: "oklch(16% 0.018 50)",
              fontFamily: "var(--font-hanken), sans-serif",
            }}
          >
            Call (416) 523-2998
          </a>
        </div>
      )}
    </header>
  );
}
