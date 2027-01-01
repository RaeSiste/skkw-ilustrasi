"use client";
import { useEffect, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger, useGSAP };

const Q = "(prefers-reduced-motion: reduce)";
const sub = (cb: () => void) => {
  const m = matchMedia(Q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
/** Baca pilihan pengguna terus. Semasa hidrasi useReduced masih false, jadi animasi perlu semak ini sebelum bermula. */
export const kurangGerak = () => matchMedia(Q).matches;
export const useReduced = () => useSyncExternalStore(sub, () => matchMedia(Q).matches, () => false);

/** Satu Lenis bagi setiap halaman, digerakkan oleh ticker GSAP dan dimusnahkan semasa keluar. */
export function useLenis(reduced: boolean) {
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: false, lerp: 0.14 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  // Fon boleh mengubah tinggi halaman, jadi kira semula kedudukan pencetus.
  useEffect(() => {
    let on = true;
    document.fonts?.ready.then(() => on && ScrollTrigger.refresh());
    return () => { on = false; };
  }, []);
}
