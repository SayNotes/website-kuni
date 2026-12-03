"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";
import { ArrowRight, Copy, MessageCircle } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { navLinks, produk, waLink, WA_KONSULTASI } from "@/lib/data";

const EMAIL = "halo@webkuni.id";

const CommandCtx = createContext<{ open: () => void }>({ open: () => {} });
export const useCommandMenu = () => useContext(CommandCtx);

/** Pembungkus: menyediakan menu Ctrl/⌘+K untuk seluruh halaman. */
export function CommandMenuProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = (fn: () => void) => {
    setIsOpen(false);
    fn();
  };

  const goTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", href);
  };

  return (
    <CommandCtx.Provider value={{ open }}>
      {children}
      <CommandDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title="Cari di Webkuni"
        description="Cari jenis website, bagian halaman, atau kontak."
      >
        <Command>
          <CommandInput placeholder="Cari jenis website, mis. toko online…" />
          <CommandList>
            <CommandEmpty>
              Tidak ditemukan. Coba kata lain atau tanya via WhatsApp.
            </CommandEmpty>

            <CommandGroup heading="Jenis website">
              {produk.map((p) => (
                <CommandItem
                  key={p.nama}
                  value={`${p.nama} ${p.kategori} ${p.desk}`}
                  onSelect={() =>
                    run(() =>
                      window.open(
                        waLink(
                          `Halo Webkuni, saya tertarik dibuatkan ${p.nama}`,
                        ),
                        "_blank",
                        "noopener,noreferrer",
                      ),
                    )
                  }
                >
                  <MessageCircle className="text-kobalt" />
                  <span className="flex-1">{p.nama}</span>
                  <span className="text-xs text-muted-foreground">
                    mulai {p.harga}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Bagian halaman">
              {navLinks.map((l) => (
                <CommandItem
                  key={l.href}
                  value={`bagian ${l.label}`}
                  onSelect={() => run(() => goTo(l.href))}
                >
                  <ArrowRight className="text-kobalt" />
                  {l.label}
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Kontak">
              <CommandItem
                value="chat whatsapp konsultasi"
                onSelect={() =>
                  run(() =>
                    window.open(WA_KONSULTASI, "_blank", "noopener,noreferrer"),
                  )
                }
              >
                <MessageCircle className="text-daun" />
                Konsultasi gratis via WhatsApp
              </CommandItem>
              <CommandItem
                value="salin email"
                onSelect={() =>
                  run(async () => {
                    try {
                      await navigator.clipboard.writeText(EMAIL);
                      toast.success("Email disalin", { description: EMAIL });
                    } catch {
                      toast.info(`Email kami: ${EMAIL}`);
                    }
                  })
                }
              >
                <Copy className="text-kobalt" />
                Salin email
                <CommandShortcut>{EMAIL}</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </CommandCtx.Provider>
  );
}
