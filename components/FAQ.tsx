"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const questions = [
  {
    question: "Do you travel outside Ballari?",
    answer:
      "Yes. We photograph weddings across Ballari, Hospet, Hampi, Bengaluru and other locations. Destination weddings can also be discussed.",
  },
  {
    question: "How far in advance should we book?",
    answer:
      "We recommend contacting us as early as possible, especially for popular wedding dates. Once we know your date and location, we can check availability.",
  },
  {
    question: "Do you photograph traditional Indian weddings?",
    answer:
      "Yes. We document traditional ceremonies, rituals, family celebrations and candid moments while keeping the photography natural and unobtrusive.",
  },
  {
    question: "Can we book photography and videography together?",
    answer:
      "Yes. Photography and cinematic wedding films can be booked together as part of a customised wedding collection.",
  },
  {
    question: "How do we get a quotation?",
    answer:
      "Send us your wedding date, location and the events you are planning. We will contact you with availability and package information.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggleQuestion(index: number) {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  }

  return (
    <section
      id="faq"
      className="bg-[#0a0a0a] px-6 py-28 text-white lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-[1000px]">

        {/* HEADER */}

        <div className="mb-16">
          <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-white/35">
            Frequently asked
          </p>

          <h2 className="text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
            Before we
            <br />

            <span className="font-editorial italic text-white/45">
              begin.
            </span>
          </h2>
        </div>

        {/* QUESTIONS */}

        <div className="border-t border-white/10">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  className="flex w-full items-center justify-between gap-8 py-7 text-left"
                >
                  <span className="text-lg font-light md:text-xl">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <Plus size={16} strokeWidth={1.5} />
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-8 pr-12">
                    <p className="max-w-2xl text-sm leading-8 text-white/40">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}