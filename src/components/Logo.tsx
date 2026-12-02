import Image from "next/image";

/** Logo WK asli Webkuni + wordmark. `light` untuk latar gelap. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src={light ? "/logo-wk-white.png" : "/logo-wk.png"}
        alt=""
        width={515}
        height={255}
        priority
        className="h-7 w-auto"
      />
      <span
        className={`font-display text-lg font-bold tracking-tight ${light ? "text-white" : "text-tinta"}`}
      >
        webkuni
      </span>
    </span>
  );
}
