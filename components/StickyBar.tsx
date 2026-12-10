"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageSquare, Phone } from "lucide-react";

/* Sticky mobile Call / Text bar. Hides whenever the treatment finder
   (#finder) is on screen, so it never overlaps finder buttons. */
export default function StickyBar() {
  const [hidden, setHidden] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const target = document.getElementById("finder");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <AnimatePresence>
        {!hidden && (
          <motion.div
            key="sticky-bar"
            initial={reduce ? { opacity: 0 } : { y: 72, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 72, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line-gold bg-ivory/90 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl"
          >
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+15083301303"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-espresso text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                Call Now
              </a>
              <a
                href="sms:+15083301303"
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-gold-deep/50 bg-white/80 text-sm font-semibold text-espresso transition-transform duration-200 active:scale-95"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={2} />
                Text Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
