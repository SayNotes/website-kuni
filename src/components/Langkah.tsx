import type { ReactNode } from "react";
import { langkah } from "@/lib/data";
import { WaIcon } from "./Hero";
import { Reveal } from "./Reveal";

export function Langkah() {
  const ilustrasi: ReactNode[] = [<IlusChat key="1" />, <IlusInvoice key="2" />, <IlusReview key="3" />, <IlusOnline key="4" />];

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
            <div className="relative h-52 overflow-hidden rounded-[14px] bg-gradient-to-b from-awan to-[#eef3f9]">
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

function Tangan({ children, className }: { children: ReactNode; className: string }) {
  return <span className={`absolute font-tangan text-lg text-biru ${className}`}>{children}</span>;
}

function IlusChat() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-5 pb-6">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#d9fdd3] px-3 py-2 text-[12px] leading-snug text-tinta shadow-kartu">
        Halo, saya mau bikin website untuk toko kue.
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[12px] leading-snug text-tinta shadow-kartu">
        Siap! Untuk toko kue cocok paket Toko Online Basic. Boleh lihat menunya?
      </div>
      <span className="mt-1 flex items-center gap-1.5 text-[11px] text-redup">
        <WaIcon className="size-3.5 text-wa" /> WhatsApp
      </span>
      <Tangan className="right-5 bottom-3 -rotate-3">gratis, tanpa kewajiban</Tangan>
    </div>
  );
}

function IlusInvoice() {
  return (
    <div className="absolute inset-0 grid place-items-center px-5">
      <div className="w-full max-w-[230px] rounded-xl bg-white p-3.5 text-[11px] shadow-jendela">
        <div className="flex items-center justify-between">
          <span className="font-mono text-redup">Invoice WK-0142</span>
          <span className="rounded-full bg-hijau/12 px-2 py-0.5 font-medium text-hijau">DP diterima</span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="flex justify-between">
            <span className="text-redup">Company Profile</span>
            <span>Rp799.000</span>
          </div>
          <div className="flex justify-between border-t border-dashed border-garis pt-1.5 font-medium">
            <span>DP 50%</span>
            <span>Rp399.500</span>
          </div>
        </div>
      </div>
      <Tangan className="right-5 bottom-3 rotate-3">sisanya setelah Anda setuju</Tangan>
    </div>
  );
}

function IlusReview() {
  return (
    <div className="absolute inset-0 grid place-items-center px-6">
      <div className="relative w-full max-w-[220px] rounded-xl bg-white p-3 shadow-jendela">
        <div className="mb-2 h-2 w-16 rounded-full bg-biru" />
        <div className="h-16 rounded-lg bg-awan" />
        <div className="mt-2 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-garis" />
          <div className="h-1.5 w-2/3 rounded-full bg-garis" />
        </div>
        <Pin className="-top-3 -right-4" n={1} text="Logo lebih besar" />
        <Pin className="top-12 -left-6" n={2} text="Ganti foto ini" />
      </div>
    </div>
  );
}

function Pin({ className, n, text }: { className: string; n: number; text: string }) {
  return (
    <span className={`absolute flex items-center gap-1.5 rounded-full bg-white py-1 pr-2.5 pl-1 text-[11px] whitespace-nowrap shadow-jendela ${className}`}>
      <span className="grid size-4 place-items-center rounded-full bg-biru text-[9px] font-semibold text-white">{n}</span>
      {text}
    </span>
  );
}

function IlusOnline() {
  return (
    <div className="absolute inset-0 grid place-items-center px-5">
      <div className="w-full max-w-[230px] overflow-hidden rounded-xl bg-white shadow-jendela">
        <div className="flex items-center gap-1.5 border-b border-garis bg-kanvas px-2.5 py-2">
          <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" fill="#1f9d6b" />
          </svg>
          <span className="text-[11px] text-redup">tokokuemama.com</span>
        </div>
        <div className="space-y-1.5 p-3">
          <div className="h-2.5 w-3/4 rounded-full bg-tinta/80" />
          <div className="h-1.5 w-1/2 rounded-full bg-garis" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <div className="aspect-square rounded-md bg-[#f6dcc4]" />
            <div className="aspect-square rounded-md bg-[#f1c7ad]" />
            <div className="aspect-square rounded-md bg-[#f6dcc4]" />
          </div>
        </div>
      </div>
      <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium shadow-kartu">
        <span className="size-1.5 rounded-full bg-hijau" /> Online
      </span>
    </div>
  );
}
