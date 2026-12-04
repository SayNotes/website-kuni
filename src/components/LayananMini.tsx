import { layananMini, waLink } from "@/lib/data";
import { Reveal } from "./Reveal";

export function LayananMini() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">Bantuan kecil, harga kecil.</h2>
        <p className="sub-bagian">Untuk website yang dibuat di tempat lain, atau kebutuhan kecil yang tidak perlu paket tahunan.</p>
      </Reveal>

      <Reveal className="kartu mx-auto mt-14 max-w-4xl overflow-hidden">
        <ul className="grid divide-y divide-garis md:grid-cols-2 md:divide-y-0">
          {layananMini.map((l, i) => (
            <li
              key={l.nama}
              className={`border-garis ${i % 2 === 0 ? "md:border-r" : ""} ${i < layananMini.length - 2 ? "md:border-b" : ""}`}
            >
              <a
                href={waLink(`Halo Webkuni, saya mau pesan ${l.nama}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 p-6 transition-colors hover:bg-kanvas"
              >
                <span>
                  <span className="block text-[17px] font-medium tracking-[-0.01em]">{l.nama}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-redup">{l.desk}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-[17px] font-medium">{l.harga}</span>
                  <span className="mt-1 block text-[13px] text-biru opacity-0 transition-opacity group-hover:opacity-100">
                    Pesan
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
