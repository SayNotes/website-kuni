import Image from "next/image";
import type { ReactNode } from "react";
import { pemilik, portofolio, testimoni } from "@/lib/data";
import { Reveal } from "./Reveal";

const isDev = process.env.NODE_ENV === "development";

/** Kotak pengingat yang hanya muncul saat `npm run dev` bila data masih kosong. */
function Pengingat({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <div className="mx-auto mt-12 max-w-2xl rounded-[20px] border-2 border-dashed border-biru/40 bg-biru-muda/50 p-6 text-center">
      <p className="font-mono text-xs text-biru">hanya terlihat saat npm run dev</p>
      <p className="mt-2 text-lg font-medium">{judul}</p>
      <p className="mt-1 text-[15px] text-redup">{children}</p>
    </div>
  );
}

export function Portofolio() {
  if (portofolio.length === 0 && !isDev) return null;

  return (
    <section id="portofolio" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Website yang sudah
          <br className="hidden sm:block" /> kami rakit.
        </h2>
        <p className="sub-bagian">Beberapa usaha yang sudah online bersama Webkuni.</p>
      </Reveal>

      {portofolio.length === 0 ? (
        <Pengingat judul="Bagian Portofolio masih kosong">
          Isi <code className="font-mono text-tinta">portofolio</code> di <code className="font-mono text-tinta">src/lib/data.ts</code> dan
          taruh screenshot di <code className="font-mono text-tinta">public/portofolio/</code>.
        </Pengingat>
      ) : (
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portofolio.map((p, i) => {
            const isi = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-kanvas">
                  <Image
                    src={p.gambar}
                    alt={`Tampilan website ${p.nama}`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <span>
                    <span className="block font-medium">{p.nama}</span>
                    <span className="text-[14px] text-redup">{p.jenis}</span>
                  </span>
                  {p.url && <span className="text-[13px] font-medium text-biru">Kunjungi</span>}
                </div>
              </>
            );
            return (
              <Reveal key={p.nama} delay={i * 0.06} className="kartu group p-2">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="block">
                    {isi}
                  </a>
                ) : (
                  isi
                )}
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}

export function Testimoni() {
  if (testimoni.length === 0 && !isDev) return null;
  const [utama, ...lain] = testimoni;

  return (
    <section id="testimoni" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Kata klien setelah
          <br className="hidden sm:block" /> websitenya online.
        </h2>
      </Reveal>

      {testimoni.length === 0 ? (
        <Pengingat judul="Bagian Testimoni masih kosong">
          Isi <code className="font-mono text-tinta">testimoni</code> di <code className="font-mono text-tinta">src/lib/data.ts</code> dengan
          kutipan asli dari klien (dengan izin mereka).
        </Pengingat>
      ) : (
        <>
          <Reveal className="kartu mx-auto mt-14 max-w-3xl p-8 text-center md:p-12">
            <p className="text-[clamp(1.25rem,2.4vw,1.6rem)] leading-snug font-medium tracking-[-0.02em] text-balance">
              “{utama.kutipan}”
            </p>
            <Penulis t={utama} tengah />
          </Reveal>
          {lain.length > 0 && (
            <div className="mx-auto mt-4 grid max-w-5xl gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lain.map((t, i) => (
                <Reveal key={t.nama} delay={i * 0.06} className="kartu p-6">
                  <p className="text-[15px] leading-relaxed">“{t.kutipan}”</p>
                  <Penulis t={t} />
                </Reveal>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function Penulis({ t, tengah = false }: { t: (typeof testimoni)[number]; tengah?: boolean }) {
  return (
    <div className={`mt-6 flex items-center gap-3 ${tengah ? "justify-center" : ""}`}>
      {t.foto ? (
        <Image src={t.foto} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
      ) : (
        <span className="grid size-10 place-items-center rounded-full bg-biru-muda font-medium text-biru">
          {t.nama.charAt(0)}
        </span>
      )}
      <span className="text-left">
        <span className="block text-[15px] font-medium">{t.nama}</span>
        <span className="block text-[14px] text-redup">{t.usaha}</span>
      </span>
    </div>
  );
}

export function TentangPemilik() {
  if (!pemilik && !isDev) return null;

  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      {!pemilik ? (
        <>
          <Reveal>
            <h2 className="judul-bagian">Siapa di balik Webkuni.</h2>
          </Reveal>
          <Pengingat judul="Bagian Tentang masih kosong">
            Isi <code className="font-mono text-tinta">pemilik</code> di <code className="font-mono text-tinta">src/lib/data.ts</code> dengan
            nama, cerita singkat, dan foto Anda.
          </Pengingat>
        </>
      ) : (
        <Reveal className="kartu mx-auto grid max-w-4xl items-center gap-8 p-2 md:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-kanvas">
            <Image src={pemilik.foto} alt={pemilik.nama} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
          </div>
          <div className="p-6 md:p-8">
            <h2 className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.03em]">
              Halo, saya {pemilik.nama}.
            </h2>
            <p className="mt-1 font-tangan text-2xl text-biru">{pemilik.peran}</p>
            <p className="mt-5 text-lg leading-relaxed text-redup">{pemilik.cerita}</p>
            {pemilik.instagram && (
              <a
                href={pemilik.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="tombol-kedua mt-6"
              >
                Lihat Instagram
              </a>
            )}
          </div>
        </Reveal>
      )}
    </section>
  );
}
