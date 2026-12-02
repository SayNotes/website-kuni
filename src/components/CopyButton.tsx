"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

/** Tombol salin teks ke clipboard + notifikasi Sonner. */
export function CopyButton({
  text,
  label,
  toastTitle,
  variant = "inverseSoft",
}: {
  text: string;
  label: string;
  toastTitle: string;
  variant?: "inverseSoft" | "soft" | "lightSoft";
}) {
  return (
    <Button
      type="button"
      size="xl"
      variant={variant}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          toast.success(toastTitle, { description: text });
        } catch {
          toast.info(text, { description: "Salin manual dari sini." });
        }
      }}
    >
      <Copy />
      {label}
    </Button>
  );
}
