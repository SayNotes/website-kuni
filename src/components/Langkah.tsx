import type { ReactNode } from "react";
import { langkah } from "@/lib/data";
import { IlusChat, IlusInvoice, IlusOnline, IlusReview } from "./LangkahAnimasi";
import { Reveal } from "./Reveal";

export function Langkah() {
  const ilustrasi: ReactNode[] = [
    <IlusChat key="1" urutan={0} />,
    <IlusInvoice key="2" urutan={1} />,
    <IlusReview key="3" urutan={2} />,
    <IlusOnline key="4" urutan={3} />,
  ];

  return (
    <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Dari chat pertama
          <br className="hidden sm:block" /> sampai online.
        </h2>
        <p className="sub-bagian">
          Empat langkah, semuanya lewat WhatsApp. Anda tidak perlu paham coding, hosting, atau domain.
        </p>
      </Reveal>

      <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {langkah.map((l, i) => (
          <Reveal as="li" key={l.judul} delay={i * 0.08} className="kartu flex flex-col p-2">
            <div className="terang relative h-52 overflow-hidden rounded-[14px] bg-gradient-to-b from-awan to-[#eef3f9]">
              {ilustrasi[i]}
            </div>
            <div className="p-4 pt-5">
              <span className="label-mono">Langkah {i + 1}</span>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{l.judul}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-redup">{l.desk}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
