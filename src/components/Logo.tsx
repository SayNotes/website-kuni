import Image from "next/image";

/** Logo WK asli Webkuni. */
export function LogoWK({ className = "h-7 w-auto", light = false }: { className?: string; light?: boolean }) {
  return (
    <Image
      src={light ? "/logo-wk-white.png" : "/logo-wk.png"}
      alt=""
      width={515}
      height={255}
      priority
      className={className}
    />
  );
}

/** Logo WK + wordmark. `light` untuk latar gelap. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoWK light={light} className="h-6 w-auto" />
      <span className={`text-[21px] font-semibold tracking-[-0.04em] ${light ? "text-white" : "text-tinta"}`}>
        webkuni
      </span>
    </span>
  );
}

/** Tile bergaya ikon aplikasi untuk bagian atas hero. */
export function LogoTile() {
  return (
    <span className="relative grid size-[76px] place-items-center rounded-[20px] bg-gradient-to-b from-white to-[#eef4fa] shadow-[0_0_0_0.5px_rgb(16_24_40/0.18),0_12px_28px_-10px_rgb(35_100_170/0.45),inset_0_1px_0_rgb(255_255_255)]">
      <LogoWK className="h-8 w-auto" />
    </span>
  );
}
