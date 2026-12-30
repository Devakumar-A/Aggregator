"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const FAQ_ITEMS = [
  {
    number: "01",
    question: "What is Starlight Hotels?",
    answer:
      "A hotel distribution and booking management partner for accommodation providers.",
  },
  {
    number: "02",
    question: "How can I list my hotel online?",
    answer:
      "Fill in the partnership form and send it to us on WhatsApp. Our team will discuss the next steps.",
  },
  {
    number: "03",
    question: "Which properties can partner?",
    answer:
      "Independent and boutique hotels, resorts, homestays, guest houses and other accommodation providers.",
  },
  {
    number: "04",
    question: "Do you manage room availability?",
    answer:
      "We manage the inventory and availability agreed in your partnership. Please keep us informed of changes.",
  },
  {
    number: "05",
    question: "Do you provide channel management?",
    answer:
      "Yes. Automatic synchronisation applies only where integrations are supported.",
  },
  {
    number: "06",
    question: "How does booking work?",
    answer:
      "Guests choose a nightly or hourly stay, select a room and book through Starlight.",
  },
  {
    number: "07",
    question: "Who collects the guest's payment?",
    answer: "You do. Guests currently pay directly at your hotel.",
  },
  {
    number: "08",
    question: "How is commission calculated?",
    answer:
      "Monthly, on revenue from bookings made through Starlight. Your rate depends on your property and revenue, and is set out in your agreement.",
  },
  {
    number: "09",
    question: "Can I offer hourly and nightly stays?",
    answer: "Yes, where it suits your property and local rules.",
  },
  {
    number: "10",
    question: "How do I get started?",
    answer:
      "Submit the enquiry form. We will contact you about onboarding.",
  },
] as const;

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = FAQ_ITEMS.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-20 w-full scroll-mt-[82px] bg-gradient-to-b from-white to-[#FBF8F2] py-20 sm:py-24 text-[#101C35]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      {/* Thin gold divider joining Section 11 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A04A]/65 to-transparent"
      />

      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column (35%, sticky on desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-[110px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A04A]/50 bg-[#F6EBD0] px-4 py-1">
              <span
                aria-hidden="true"
                className="h-2 w-2 rotate-45 bg-[#8A6220]"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
                FAQ
              </span>
            </div>

            <h2
              id="faq-heading"
              className="mt-4 font-serif text-[clamp(2.25rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#101C35]"
            >
              <span className="block">Questions,</span>
              <span className="block italic text-[#8A6220]">
                Clearly Answered.
              </span>
            </h2>

            {/* Small Contact Card */}
            <div className="mt-8 rounded-[22px] border border-[#C9A04A]/40 bg-white p-6 shadow-[0_14px_38px_rgba(16,28,53,0.06)]">
              <p className="font-serif text-xl font-medium text-[#101C35]">
                Still have a question?
              </p>
              <a
                href="#enquiry"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D8B467] via-[#C9A04A] to-[#D8B467] px-6 py-3.5 text-sm font-semibold text-[#101C35] shadow-[0_8px_22px_rgba(201,160,74,0.28)] transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A] focus-visible:ring-offset-2"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column (65%): 10 Numbered Accordion Cards */}
          <div className="lg:col-span-8 space-y-3.5">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const triggerId = `faq-trigger-${item.number}`;
              const panelId = `faq-panel-${item.number}`;

              return (
                <div
                  key={item.number}
                  className={`relative overflow-hidden rounded-[20px] border transition-all duration-300 motion-reduce:transition-none ${
                    isOpen
                      ? "border-[#C9A04A]/65 bg-[#FBF6E8] shadow-[0_14px_34px_rgba(16,28,53,0.06)]"
                      : "border-[#C9A04A]/25 bg-white hover:border-[#C9A04A]/55"
                  }`}
                >
                  {/* Gold Left Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[3.5px] bg-[#C9A04A] transition-opacity duration-300 motion-reduce:transition-none ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <h3>
                    <button
                      ref={(el) => {
                        triggerRefs.current[index] = el;
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A04A]"
                    >
                      <span className="flex items-baseline gap-3.5 min-w-0">
                        <span className="shrink-0 font-serif text-base font-semibold tracking-wide text-[#8A6220]">
                          {item.number}
                        </span>
                        <span className="text-base sm:text-[17px] font-semibold leading-snug text-[#101C35]">
                          {item.question}
                        </span>
                      </span>

                      {/* Plus -> Minus Indicator */}
                      <span
                        aria-hidden="true"
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none ${
                          isOpen
                            ? "border-[#C9A04A] bg-[#C9A04A] text-[#101C35]"
                            : "border-[#C9A04A]/40 bg-[#FBF8F2] text-[#8A6220]"
                        }`}
                      >
                        <span className="h-[1.75px] w-3.5 rounded-full bg-current" />
                        <span
                          className={`absolute h-3.5 w-[1.75px] rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                            isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Answer kept in DOM for search engines; smooth 300ms grid collapse */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pl-[3.25rem] sm:px-6 sm:pb-5 sm:pl-[3.75rem] text-sm sm:text-base leading-relaxed text-[#101C35]/85">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
