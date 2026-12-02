import { ArrowLeftRight, ArrowUpRight, Bug, Globe, Heart, ShieldCheck, Smartphone } from "lucide-react";
import { layananMini, waLink } from "@/lib/data";
import { SectionTitle } from "./SectionTitle";

// ikon sesuai urutan data layananMini
const ikon = [Globe, Heart, Bug, ArrowLeftRight, ShieldCheck, Smartphone];

export function LayananMini() {
  return (
    <section id="layanan" className="bg-kertas-2/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Layanan" desc="Butuh bantuan kecil saja? Ini yang paling sering dipesan.">
          Bantuan kecil, harga kecil.
        </SectionTitle>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {layananMini.map((l, i) => {
            const Icon = ikon[i % ikon.length];
            return (
              <li key={l.nama}>
                <a
                  href={waLink(`Halo Webkuni, saya mau pesan ${l.nama}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start gap-4 rounded-3xl bg-white p-6 ring-1 ring-garis transition-shadow hover:shadow-[0_16px_40px_-24px_rgb(35_100_170/0.5)] hover:ring-langit/60"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-kertas-2 text-kobalt">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-display font-semibold text-tinta transition-colors group-hover:text-kobalt">
                        {l.nama}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-tinta-2 transition-colors group-hover:text-kobalt" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-sm text-tinta-2">{l.desk}</span>
                    <span className="mt-3 block font-display font-bold text-tinta">{l.harga}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
