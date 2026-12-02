"use client";

import { Plus } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { faq, WA_KONSULTASI } from "@/lib/data";
import { SectionTitle } from "./SectionTitle";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24 md:py-32">
      <SectionTitle eyebrow="FAQ">Yang sering ditanyakan.</SectionTitle>

      {/* Radix Accordion: keyboard, aria-expanded & aria-controls ditangani otomatis */}
      <AccordionPrimitive.Root type="single" collapsible defaultValue="0" className="mt-12 space-y-3">
        {faq.map((f, i) => (
          <AccordionPrimitive.Item
            key={f.q}
            value={String(i)}
            className="rounded-3xl bg-white ring-1 ring-garis transition-shadow data-[state=open]:shadow-[0_16px_40px_-28px_rgb(35_100_170/0.5)]"
          >
            <AccordionPrimitive.Header asChild>
              <h3>
                <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left font-display font-semibold text-tinta md:text-lg">
                  {f.q}
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-kertas-2 text-kobalt-tua transition-[transform,background-color,color] duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-kobalt group-data-[state=open]:text-white"
                    aria-hidden="true"
                  >
                    <Plus className="size-4" strokeWidth={2.5} />
                  </span>
                </AccordionPrimitive.Trigger>
              </h3>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="px-6 pb-6 leading-relaxed text-tinta-2">{f.a}</p>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        ))}
      </AccordionPrimitive.Root>

      <p className="mt-10 text-center text-tinta-2">
        Pertanyaan lain?{" "}
        <a
          href={WA_KONSULTASI}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-kobalt underline-offset-4 hover:underline"
        >
          Tanya via WhatsApp
        </a>
      </p>
    </section>
  );
}
