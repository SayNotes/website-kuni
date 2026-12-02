import { langkah } from "@/lib/data";
import { SectionTitle } from "./SectionTitle";

export function CaraKerja() {
  return (
    <section className="px-4 pt-6">
      <div className="mx-auto max-w-6xl rounded-[36px] bg-tinta px-5 py-20 md:px-12 md:py-24">
        <SectionTitle eyebrow="Cara kerja" light>
          4 langkah sampai online.
        </SectionTitle>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {langkah.map((l, i) => (
            <li key={l.judul} className="rounded-3xl bg-navy-2 p-6">
              <span className="font-display text-sm font-bold text-langit">0{i + 1}</span>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{l.judul}</h3>
              <p className="mt-2 text-sm leading-relaxed text-langit-muda/70">{l.desk}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
