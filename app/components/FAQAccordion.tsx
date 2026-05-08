"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Yes! One Day Home Services operates across Mississauga and the broader GTA. If you're not sure whether we come to your neighbourhood, call (416) 523-2998 and Ana will confirm right away.",
  },
  {
    q: "Do you offer same-day or next-day service?",
    a: "Yes — same-day and next-day services are available for many jobs. The name says it: we are built around getting things done quickly without sacrificing how they're done. Contact us to check availability for your job.",
  },
  {
    q: "What kinds of work do you do?",
    a: "Home renovation, electrical work (ceiling lights, new fixtures), interior painting, general home maintenance, and repair services. If you're not sure whether your job fits, call and describe it — we'll let you know honestly if it's in scope.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. We are insured and perform electrical work in compliance with Ontario electrical standards. Confirmation is available on request before any work begins.",
  },
  {
    q: "How do you handle scheduling and communication?",
    a: "Ana handles consultations and scheduling. She returns calls and emails same day — multiple clients have specifically noted how responsive the team is. Once a project is scheduled, you get a clear arrival window, not a vague 'sometime in the afternoon.'",
  },
  {
    q: "What do you do after finishing a job?",
    a: "The work area is left spotless — furniture returned, debris cleared, tools out of the way. Clients consistently mention this in their reviews. Your home should look better when we leave than when we arrived, not just for the work we did.",
  },
  {
    q: "How do I book an estimate?",
    a: "Call (416) 523-2998 or reach out through Ana's contact channels. Estimates are free. Ana will discuss the scope, confirm the timeline, and give you a clear quote before any work begins.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="rounded-lg overflow-hidden border"
          style={{ borderColor: "oklch(32% 0.018 50)" }}
        >
          <button
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200"
            style={{
              backgroundColor: open === i ? "oklch(22% 0.018 50)" : "oklch(20% 0.018 50)",
              color: "oklch(90% 0.018 75)",
              fontFamily: "var(--font-hanken), sans-serif",
            }}
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="text-base font-600">{faq.q}</span>
            <span
              className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-lg transition-transform duration-200"
              style={{
                color: "oklch(72% 0.14 70)",
                transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
              }}
              aria-hidden="true"
            >
              +
            </span>
          </button>
          {open === i && (
            <div
              className="px-6 py-5 text-base leading-relaxed border-t"
              style={{
                backgroundColor: "oklch(19% 0.018 50)",
                color: "oklch(70% 0.015 60)",
                fontFamily: "var(--font-hanken), sans-serif",
                borderColor: "oklch(28% 0.018 50)",
              }}
            >
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
