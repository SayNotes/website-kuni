"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { WA_KONSULTASI } from "@/lib/data";
import { WaIcon } from "./WaIcon";

/** Tombol WhatsApp yang muncul di pojok bawah setelah pengunjung melewati hero. */
export function WaMengambang() {
  const [tampil, setTampil] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const dekatBawah = y + window.innerHeight > document.body.scrollHeight - 500;
    setTampil(y > 700 && !dekatBawah);
  });

  return (
    <AnimatePresence>
      {tampil && (
        <motion.a
          href={WA_KONSULTASI}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24, scale: 0.9, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 16, scale: 0.95, filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full bg-permukaan p-1.5 pr-1.5 shadow-jendela sm:right-6 sm:bottom-6 sm:pr-5"
          aria-label="Chat WhatsApp dengan Webkuni"
        >
          <span className="grid size-11 place-items-center rounded-full bg-wa text-white">
            <WaIcon className="size-6" />
          </span>
          <span className="hidden text-[15px] font-medium text-tinta sm:block">Chat WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
