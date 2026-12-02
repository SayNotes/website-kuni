import { WA_KONSULTASI } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { HeroMockup } from "./HeroMockup";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      {/* cahaya lembut dari dua biru logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_50%_at_50%_0%,rgb(63_167_219/0.22),transparent_70%)]"
      />

      <div className="mx-auto max-w-3xl px-5 text-center">
        <h1 className="animate-in fade-in slide-in-from-bottom-3 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-tinta duration-700 motion-reduce:animate-none">
          Website jadi,
          <br />
          <span className="text-kobalt">usaha jalan.</span>
        </h1>
        <p className="animate-in fade-in mt-6 text-lg text-tinta-2 delay-150 duration-700 fill-mode-both motion-reduce:animate-none md:text-xl">
          Dibuat cepat, mulai Rp149rb.
        </p>
        <div className="animate-in fade-in mt-9 flex justify-center delay-300 duration-700 fill-mode-both motion-reduce:animate-none">
          <Button asChild size="xl">
            <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer">
              <WaIcon />
              Chat WhatsApp
            </a>
          </Button>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-8 mx-auto mt-16 max-w-5xl px-5 delay-300 duration-1000 fill-mode-both motion-reduce:animate-none md:mt-20">
        <HeroMockup />
      </div>
    </section>
  );
}

export function WaIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
