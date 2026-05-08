import SiteHeader from "./components/SiteHeader";
import FAQAccordion from "./components/FAQAccordion";

const services = [
  {
    title: "Home Renovation",
    description:
      "Kitchens, bathrooms, basements, and living spaces — full-scope renovation handled by a team that shows up on time and finishes what it starts. No subcontracting surprises.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="12" width="22" height="13" rx="1" />
        <path d="M1 12L14 3l13 9" />
        <path d="M10 25V18h8v7" />
      </svg>
    ),
  },
  {
    title: "Electrical Work",
    description:
      "Ceiling lights, new fixtures, panel work, and electrical upgrades done in compliance with Ontario electrical standards. Licensed, insured, and done right the first time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 3L7 15h7l-1 10 9-13h-7l1-9z" />
      </svg>
    ),
  },
  {
    title: "Interior Painting",
    description:
      "Walls, trim, ceilings, cabinetry. Proper prep, clean lines, and a finish that looks professional because it is. The area is left spotless when we're done.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 23c0-2 2-3 2-3s2 1 2 3a2 2 0 01-4 0z" />
        <path d="M7 20V8" />
        <path d="M7 8c0 0 2-2 5-2h9l-2 6H12" />
        <path d="M19 6l2 6" />
      </svg>
    ),
  },
  {
    title: "General Maintenance & Repair",
    description:
      "Drywall, doors, fixtures, odds and ends — the jobs that pile up until they become a real problem. Call with the list; we'll tell you honestly what we can tackle.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 3a4 4 0 00-5.66 5.66L4 20l4 4 11.34-11.34A4 4 0 0021 3z" />
        <path d="M8 16l4 4" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    name: "Summer L.",
    text: "Ana was incredibly responsive and kind. The whole team was professional, punctual, and efficient. My place looks amazing. Highly recommend — and the cleanup was perfect.",
    rating: 5,
  },
  {
    name: "Luis V.",
    text: "Had ceiling lights installed. Ricardo showed up on time, worked cleanly, and the result was exactly what I wanted. Ana followed up the same day to confirm everything was good. Great team.",
    rating: 5,
  },
  {
    name: "Eric W.",
    text: "Fast, professional, and honest. They told me what the job would actually cost before starting and stuck to it. No surprises. The painting looks flawless.",
    rating: 5,
  },
  {
    name: "M.T.",
    text: "Booked them for a bathroom renovation. John and the team finished on time, left the space clean, and Ana was easy to reach throughout the whole project. Will use them again.",
    rating: 5,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Call or Message Ana",
    description:
      "Reach Ana at (416) 523-2998. Describe what you need — she listens, asks the right questions, and gives you a straight answer on whether the job fits.",
  },
  {
    number: "02",
    title: "Free On-Site Estimate",
    description:
      "We come to you, assess the work, and provide a clear written quote. No vague ranges, no bait-and-switch. You know the number before anything begins.",
  },
  {
    number: "03",
    title: "Confirmed Schedule",
    description:
      "Once you approve the quote, Ana books you in with a specific arrival window — not 'sometime in the afternoon.' You know when we're coming.",
  },
  {
    number: "04",
    title: "Work Done Right",
    description:
      "John, Ricardo, and the team execute. Same-day and next-day availability for many jobs. The name isn't a tagline — speed and quality are how we operate.",
  },
  {
    number: "05",
    title: "Spotless Handoff",
    description:
      "When the job is done, the space is cleaner than we found it. Furniture returned, debris cleared, tools gone. Your home looks better when we leave.",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Yes! One Day Home Services",
    description:
      "Family-run home renovation, electrical, painting, and maintenance team in Mississauga. Same-day and next-day availability. Professional, punctual, spotless results.",
    telephone: "+14165232998",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2255 Dundas St W",
      addressLocality: "Mississauga",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    areaServed: ["Mississauga", "Toronto", "GTA", "Brampton", "Oakville"],
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "11",
      bestRating: "5",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <main style={{ backgroundColor: "oklch(16% 0.018 50)", color: "oklch(90% 0.018 75)" }}>

        {/* ─── HERO ─── */}
        <section
          className="pt-32 pb-20 px-6"
          style={{ backgroundColor: "oklch(16% 0.018 50)" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: headline + CTA */}
              <div>
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-600 mb-6 tracking-wide uppercase"
                  style={{
                    backgroundColor: "oklch(22% 0.018 50)",
                    color: "oklch(72% 0.14 70)",
                    border: "1px solid oklch(32% 0.018 50)",
                    fontFamily: "var(--font-hanken), sans-serif",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: "oklch(72% 0.14 70)" }}
                  />
                  Mississauga & GTA
                </div>

                <h1
                  className="text-5xl md:text-6xl font-400 leading-tight mb-6"
                  style={{
                    color: "oklch(93% 0.018 75)",
                    fontFamily: "var(--font-krona), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Yes!
                  <br />
                  <span style={{ color: "oklch(72% 0.14 70)" }}>One Day</span>
                  <br />
                  Home Services
                </h1>

                <p
                  className="text-lg leading-relaxed mb-8 max-w-md"
                  style={{
                    color: "oklch(68% 0.015 60)",
                    fontFamily: "var(--font-hanken), sans-serif",
                  }}
                >
                  A family team — Ana, John, and Ricardo — doing home renovation,
                  electrical, painting, and maintenance in Mississauga since 2018.
                  Same-day availability. Spotless results. 11 five-star reviews.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:4165232998"
                    className="px-8 py-4 rounded text-base font-700 text-center transition-all duration-160"
                    style={{
                      backgroundColor: "oklch(72% 0.14 70)",
                      color: "oklch(16% 0.018 50)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    Call (416) 523-2998
                  </a>
                  <a
                    href="#services"
                    className="px-8 py-4 rounded text-base font-600 text-center border transition-all duration-160"
                    style={{
                      borderColor: "oklch(32% 0.018 50)",
                      color: "oklch(75% 0.015 60)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    See Services
                  </a>
                </div>
              </div>

              {/* Right: trust bento grid */}
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="col-span-2 rounded-xl p-6"
                  style={{
                    backgroundColor: "oklch(20% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div
                    className="text-4xl font-400 mb-1"
                    style={{
                      color: "oklch(72% 0.14 70)",
                      fontFamily: "var(--font-krona), sans-serif",
                    }}
                  >
                    5.0
                  </div>
                  <div
                    className="text-sm"
                    style={{
                      color: "oklch(60% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    Google Rating — 11 reviews
                  </div>
                  <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} width="16" height="16" viewBox="0 0 20 20" fill="oklch(72% 0.14 70)" aria-hidden="true">
                        <path d="M10 1l2.39 4.84L18 6.91l-4 3.9.94 5.5L10 13.77l-4.94 2.54.94-5.5-4-3.9 5.61-.17z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-xl p-5"
                  style={{
                    backgroundColor: "oklch(20% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div
                    className="text-3xl font-400 mb-1"
                    style={{
                      color: "oklch(90% 0.018 75)",
                      fontFamily: "var(--font-krona), sans-serif",
                    }}
                  >
                    8+
                  </div>
                  <div
                    className="text-xs"
                    style={{
                      color: "oklch(55% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    Years serving Mississauga
                  </div>
                </div>

                <div
                  className="rounded-xl p-5"
                  style={{
                    backgroundColor: "oklch(20% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div
                    className="text-3xl font-400 mb-1"
                    style={{
                      color: "oklch(90% 0.018 75)",
                      fontFamily: "var(--font-krona), sans-serif",
                    }}
                  >
                    Same
                    <span style={{ color: "oklch(72% 0.14 70)" }}>Day</span>
                  </div>
                  <div
                    className="text-xs"
                    style={{
                      color: "oklch(55% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    Available for many jobs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STAT STRIP ─── */}
        <section
          className="py-10 border-y"
          style={{
            backgroundColor: "oklch(18% 0.018 50)",
            borderColor: "oklch(28% 0.018 50)",
          }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { stat: "11", label: "5-star Google reviews" },
                { stat: "3", label: "Family team members" },
                { stat: "2018", label: "Serving Mississauga" },
                { stat: "100%", label: "Spotless job handoff" },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    className="text-3xl font-400 mb-1"
                    style={{
                      color: "oklch(72% 0.14 70)",
                      fontFamily: "var(--font-krona), sans-serif",
                    }}
                  >
                    {item.stat}
                  </div>
                  <div
                    className="text-sm"
                    style={{
                      color: "oklch(55% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SERVICES ─── */}
        <section id="services" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <h2
                className="text-3xl md:text-4xl font-400 mb-4"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                What We Do
              </h2>
              <p
                className="text-base max-w-xl"
                style={{
                  color: "oklch(60% 0.015 55)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                Home renovation, electrical, painting, and maintenance — handled by the
                same family team, start to finish. No outsourcing, no surprises.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((svc) => (
                <div
                  key={svc.title}
                  className="rounded-xl p-8"
                  style={{
                    backgroundColor: "oklch(19% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                    style={{
                      backgroundColor: "oklch(22% 0.018 50)",
                      color: "oklch(72% 0.14 70)",
                    }}
                  >
                    {svc.icon}
                  </div>
                  <h3
                    className="text-xl font-600 mb-3"
                    style={{
                      color: "oklch(88% 0.018 75)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {svc.title}
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{
                      color: "oklch(60% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TEAM ─── */}
        <section
          id="team"
          className="py-24 px-6 border-t"
          style={{
            backgroundColor: "oklch(18% 0.018 50)",
            borderColor: "oklch(26% 0.018 50)",
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <h2
                className="text-3xl md:text-4xl font-400 mb-4"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                The Team
              </h2>
              <p
                className="text-base max-w-xl"
                style={{
                  color: "oklch(60% 0.015 55)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                Yes! One Day is a family business in every sense. You work with the
                same people every time — and they take it personally.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Ana",
                  role: "Scheduling & Client Relations",
                  description:
                    "Ana handles everything from first call to job completion. She returns messages same day, gives straight answers, and makes sure the schedule matches your life — not the other way around. Clients mention her by name in nearly every review.",
                },
                {
                  name: "John",
                  role: "Lead Renovation & Site Work",
                  description:
                    "John leads on-site execution. Renovation, structural work, complex repairs — he's built a reputation for getting the scope right upfront and delivering exactly what was promised. No half-measures.",
                },
                {
                  name: "Ricardo",
                  role: "Electrical & Finishing",
                  description:
                    "Ricardo handles electrical work, fixtures, and finish-quality detail. Ontario-compliant, insured, and precise. He works clean — the kind of installer whose work looks intentional, not like an afterthought.",
                },
              ].map((member) => (
                <div
                  key={member.name}
                  className="rounded-xl p-8"
                  style={{
                    backgroundColor: "oklch(20% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-400 mb-5"
                    style={{
                      backgroundColor: "oklch(24% 0.018 50)",
                      color: "oklch(72% 0.14 70)",
                      fontFamily: "var(--font-krona), sans-serif",
                      border: "1px solid oklch(32% 0.018 50)",
                    }}
                  >
                    {member.name[0]}
                  </div>
                  <h3
                    className="text-xl font-600 mb-1"
                    style={{
                      color: "oklch(88% 0.018 75)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-xs font-600 uppercase tracking-widest mb-4"
                    style={{
                      color: "oklch(72% 0.14 70)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: "oklch(58% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {member.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── REVIEWS ─── */}
        <section id="reviews" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <h2
                className="text-3xl md:text-4xl font-400 mb-4"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                What Clients Say
              </h2>
              <p
                className="text-base"
                style={{
                  color: "oklch(60% 0.015 55)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                11 Google reviews. All five stars. The patterns below repeat across every one of them.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="rounded-xl p-8"
                  style={{
                    backgroundColor: "oklch(20% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="oklch(72% 0.14 70)" aria-hidden="true">
                        <path d="M10 1l2.39 4.84L18 6.91l-4 3.9.94 5.5L10 13.77l-4.94 2.54.94-5.5-4-3.9 5.61-.17z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote
                    className="text-base leading-relaxed mb-5"
                    style={{
                      color: "oklch(72% 0.015 60)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <p
                    className="text-sm font-600"
                    style={{
                      color: "oklch(88% 0.018 75)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{
                      color: "oklch(50% 0.015 55)",
                      fontFamily: "var(--font-hanken), sans-serif",
                    }}
                  >
                    Google Review
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PROCESS ─── */}
        <section
          className="py-24 px-6 border-t"
          style={{
            backgroundColor: "oklch(18% 0.018 50)",
            borderColor: "oklch(26% 0.018 50)",
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <h2
                className="text-3xl md:text-4xl font-400 mb-4"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                How It Works
              </h2>
              <p
                className="text-base max-w-xl"
                style={{
                  color: "oklch(60% 0.015 55)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                Clear, honest, and fast. From first call to finished job, this is what
                to expect when you work with us.
              </p>
            </div>

            <div className="space-y-6">
              {processSteps.map((step, idx) => (
                <div
                  key={step.number}
                  className="flex gap-8 items-start p-8 rounded-xl"
                  style={{
                    backgroundColor: "oklch(20% 0.018 50)",
                    border: "1px solid oklch(28% 0.018 50)",
                  }}
                >
                  <div
                    className="flex-shrink-0 text-3xl font-400 leading-none"
                    style={{
                      color: "oklch(30% 0.018 50)",
                      fontFamily: "var(--font-krona), sans-serif",
                    }}
                  >
                    {step.number}
                  </div>
                  <div>
                    <h3
                      className="text-lg font-600 mb-2"
                      style={{
                        color: "oklch(88% 0.018 75)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-base leading-relaxed"
                      style={{
                        color: "oklch(58% 0.015 55)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── STANDARDS STATEMENT ─── */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div
              className="rounded-2xl p-10 md:p-14"
              style={{
                backgroundColor: "oklch(19% 0.018 50)",
                border: "1px solid oklch(28% 0.018 50)",
              }}
            >
              <div
                className="text-xs font-600 uppercase tracking-widest mb-6"
                style={{
                  color: "oklch(72% 0.14 70)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                Our Commitment
              </div>
              <h2
                className="text-2xl md:text-3xl font-400 mb-6 leading-snug"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                We operate the way we'd want someone to operate in our own home.
              </h2>
              <div
                className="space-y-4 text-base leading-relaxed"
                style={{
                  color: "oklch(62% 0.015 55)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                <p>
                  That means showing up when we say we will. Telling you what the job
                  will cost before it starts — not during, not after. Doing the work
                  correctly, not quickly. And leaving the space cleaner than we found
                  it, every time.
                </p>
                <p>
                  Ana, John, and Ricardo are not a franchise. They're a family who built
                  this business on repeat clients and word of mouth. The name "Yes! One
                  Day" isn't marketing — it's a promise that speed and quality don't
                  have to trade off. They operate as if their reputation depends on
                  every single job, because it does.
                </p>
                <p>
                  Electrical work is done in compliance with Ontario standards. Insurance
                  documentation is available on request before any work begins. If
                  something doesn't go the way it should, they fix it — that's also what
                  the reviews say.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section
          id="faq"
          className="py-24 px-6 border-t"
          style={{
            backgroundColor: "oklch(18% 0.018 50)",
            borderColor: "oklch(26% 0.018 50)",
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <h2
                className="text-3xl md:text-4xl font-400 mb-4"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                Common Questions
              </h2>
            </div>
            <FAQAccordion />
          </div>
        </section>

        {/* ─── CONTACT ─── */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Left: contact details */}
              <div>
                <h2
                  className="text-3xl md:text-4xl font-400 mb-6"
                  style={{
                    color: "oklch(90% 0.018 75)",
                    fontFamily: "var(--font-krona), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Get in Touch
                </h2>
                <p
                  className="text-base leading-relaxed mb-10"
                  style={{
                    color: "oklch(60% 0.015 55)",
                    fontFamily: "var(--font-hanken), sans-serif",
                  }}
                >
                  Call or message Ana directly. Estimates are free. She returns calls
                  same day — usually faster. Describe the job, get a real answer.
                </p>

                <div className="space-y-6">
                  <div>
                    <p
                      className="text-xs font-600 uppercase tracking-widest mb-2"
                      style={{
                        color: "oklch(50% 0.015 55)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      Phone
                    </p>
                    <a
                      href="tel:4165232998"
                      className="text-2xl font-400 transition-colors duration-200"
                      style={{
                        color: "oklch(72% 0.14 70)",
                        fontFamily: "var(--font-krona), sans-serif",
                      }}
                    >
                      (416) 523-2998
                    </a>
                  </div>

                  <div>
                    <p
                      className="text-xs font-600 uppercase tracking-widest mb-2"
                      style={{
                        color: "oklch(50% 0.015 55)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      Service Area
                    </p>
                    <p
                      className="text-base"
                      style={{
                        color: "oklch(72% 0.015 60)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      Mississauga, Toronto, Brampton, Oakville, GTA
                    </p>
                  </div>

                  <div>
                    <p
                      className="text-xs font-600 uppercase tracking-widest mb-2"
                      style={{
                        color: "oklch(50% 0.015 55)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      Hours
                    </p>
                    <p
                      className="text-base"
                      style={{
                        color: "oklch(72% 0.015 60)",
                        fontFamily: "var(--font-hanken), sans-serif",
                      }}
                    >
                      Monday – Saturday, 8 AM – 6 PM
                    </p>
                  </div>
                </div>

                <a
                  href="tel:4165232998"
                  className="mt-10 inline-block px-8 py-4 rounded text-base font-700 transition-all duration-160"
                  style={{
                    backgroundColor: "oklch(72% 0.14 70)",
                    color: "oklch(16% 0.018 50)",
                    fontFamily: "var(--font-hanken), sans-serif",
                  }}
                >
                  Call Now — Free Estimate
                </a>
              </div>

              {/* Right: map */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid oklch(28% 0.018 50)" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.8!2d-79.6541!3d43.5826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDM0JzU3LjQiTiA3OcKwMzknMTQuOCJX!5e0!3m2!1sen!2sca!4v1"
                  width="100%"
                  height="420"
                  style={{ border: 0, display: "block", filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Yes! One Day Home Services location — Mississauga, ON"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── FOOTER ─── */}
        <footer
          className="py-12 px-6 border-t"
          style={{
            backgroundColor: "oklch(14% 0.018 50)",
            borderColor: "oklch(24% 0.018 50)",
          }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
            <div>
              <p
                className="text-lg font-400 mb-2"
                style={{
                  color: "oklch(90% 0.018 75)",
                  fontFamily: "var(--font-krona), sans-serif",
                }}
              >
                Yes!<span style={{ color: "oklch(72% 0.14 70)" }}>One Day</span>
              </p>
              <p
                className="text-sm"
                style={{
                  color: "oklch(48% 0.015 55)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                Mississauga Home Services — Family team since 2018
              </p>
            </div>

            <div className="text-right">
              <a
                href="tel:4165232998"
                className="text-base font-600 block mb-2"
                style={{
                  color: "oklch(72% 0.14 70)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                (416) 523-2998
              </a>
              <p
                className="text-xs"
                style={{
                  color: "oklch(40% 0.015 50)",
                  fontFamily: "var(--font-hanken), sans-serif",
                }}
              >
                &copy; {new Date().getFullYear()} Yes! One Day Home Services. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
