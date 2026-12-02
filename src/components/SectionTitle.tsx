import { cn } from "@/lib/utils";

/** Judul section seragam: rata tengah, Poppins Bold, deskripsi opsional satu kalimat. */
export function SectionTitle({
  eyebrow,
  children,
  desc,
  className,
  light = false,
}: {
  eyebrow?: string;
  children: React.ReactNode;
  desc?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
            light ? "bg-langit/15 text-langit" : "bg-kertas-2 text-kobalt",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-[2rem] leading-[1.1] font-bold tracking-[-0.025em] md:text-[2.75rem]",
          light ? "text-white" : "text-tinta",
        )}
      >
        {children}
      </h2>
      {desc && (
        <p className={cn("mt-4 text-base md:text-lg", light ? "text-langit-muda/75" : "text-tinta-2")}>{desc}</p>
      )}
    </div>
  );
}
