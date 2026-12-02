import { layananMini, waLink } from "@/lib/data";

export function LayananMini() {
  return (
    <section id="layanan" className="bg-kertas-2/70 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2
            className="font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] md:text-5xl"
            style={{ fontVariationSettings: '"wdth" 90' }}
          >
            Bantuan kecil, harga kecil.
          </h2>
          <p className="mt-4 max-w-sm text-tinta-2">
            Hanya butuh sedikit bantuan? Ini layanan yang paling sering dipesan.
          </p>
        </div>

        <ul className="divide-y divide-garis">
          {layananMini.map((l) => (
            <li key={l.nama}>
              <a
                href={waLink(`Halo Webkuni, saya mau pesan ${l.nama}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-5"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-lg font-bold whitespace-nowrap transition-colors group-hover:text-kobalt">
                      {l.nama}
                    </span>
                    <span className="hidden h-px flex-1 translate-y-[-4px] border-b-2 border-dotted border-garis sm:block" />
                  </span>
                  <span className="mt-1 block text-sm text-tinta-2">{l.desk}</span>
                </span>
                <span className="font-display text-lg font-bold whitespace-nowrap">{l.harga}</span>
                <span className="hidden rounded-xl border-2 border-tinta px-3 py-1.5 text-sm font-semibold transition-colors group-hover:bg-tinta group-hover:text-kertas sm:inline-block">
                  Pesan
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
