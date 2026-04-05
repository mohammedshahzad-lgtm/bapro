"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  heading?: string;
}

function AccordionItem({ item, isOpen, toggle, id }: { item: FAQItem; isOpen: boolean; toggle: () => void; id: string }) {
  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={`faq-${id}`}
        id={`faq-btn-${id}`}
      >
        <span className="text-lg font-medium text-[var(--color-primary)] pr-4 group-hover:text-[var(--color-accent)] transition-colors duration-200">
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-[var(--color-text-muted)] transition-transform duration-200 ${
            isOpen ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="10" y1="4" x2="10" y2="16" />
            <line x1="4" y1="10" x2="16" y2="10" />
          </svg>
        </span>
      </button>
      <div
        id={`faq-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-base text-[var(--color-text-muted)] leading-[1.7]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQAccordion({ items, heading = "Common Questions" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[var(--color-bg-secondary)] py-24">
      <div className="mx-auto max-w-[800px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] md:text-[36px] font-bold text-[var(--color-primary)] mb-12">
          {heading}
        </h2>
        <div>
          {items.map((item, i) => (
            <AccordionItem
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
              id={String(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
