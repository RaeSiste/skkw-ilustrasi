"use client";
import { useRef } from "react";
import type { Rumah } from "@/lib/data";
import { GAYA, lantun, lari, rangka, type Gaya, type NamaGaya, type Rangka } from "@/lib/atlet";
import { gsap, kurangGerak, useGSAP, useReduced } from "@/lib/motion";

/** Setiap rumah ada seorang atlet yang tetap, supaya rumah dikenali melalui orangnya dan huruf di dada, bukan warna sahaja. */
const ORANG: Record<Rumah, { kulit: string; gelap: string; rambut: "tudung" | "pendek" | "ekor" | "kerinting"; huruf: string }> = {
  merah: { kulit: "#c98a5e", gelap: "#a96d45", rambut: "tudung", huruf: "M" },
  biru: { kulit: "#8d5a3b", gelap: "#6f432a", rambut: "pendek", huruf: "B" },
  kuning: { kulit: "#e0a87c", gelap: "#c08559", rambut: "ekor", huruf: "K" },
  hijau: { kulit: "#a86d45", gelap: "#875330", rambut: "kerinting", huruf: "H" },
};
/** Susunan lukisan dari belakang ke depan. */
const BELAKANG = ["lenganJauh", "tapakTanganJauh", "bajuTanganJauh", "kakiJauh", "stokinJauh", "kasutJauh", "tapakJauh", "seluarJauh", "kakiDekat", "stokinDekat", "kasutDekat", "tapakDekat", "seluarDekat", "seluar", "leher", "badan"] as const;
const DEPAN = ["lenganDekat", "tapakTanganDekat", "bajuTanganDekat"] as const;

const RAMBUT = {
  tudung: <path className="at-rambut" fillRule="evenodd" d="M-1 -19C11 -19 17 -11 17 -3C17 4 15 9 11 13C15 18 13 25 4 27C-6 29 -17 26 -18 19C-19 13 -17 10 -18 -1C-18 -12 -12 -19 -1 -19ZM3 -11C-4 -10 -7 -3 -5 4C-3 10 3 13 8 11C13 8 15 2 14 -4C13 -9 9 -12 3 -11Z" />,
  ekor: <><path className="at-rambut" d="M15 -6C13 -16 4 -20 -5 -18C-15 -16 -18 -7 -16 2C-15 7 -12 10 -9 11C-8 5 -7 1 -4 -3C3 -3 10 -3 15 -6Z" /><path className="at-rambut" d="M-13 -12C-24 -16 -33 -9 -34 2C-34 8 -32 13 -28 15C-29 8 -25 1 -15 -2Z" /><circle className="at-ikat" cx="-15.5" cy="-7" r="3.4" /></>,
  kerinting: <><path className="at-rambut" d="M14 -8C17 -13 12 -19 7 -18C4 -23 -4 -23 -7 -19C-13 -20 -18 -14 -16 -9C-20 -5 -18 2 -14 4C-13 7 -11 8 -9 8C-9 3 -8 -1 -5 -4C2 -4 9 -5 14 -8Z" /><path className="at-ikatkepala" d="M-16.5 -2.5L15.5 -7.5L15.8 -3.8L-15.8 1.5Z" /></>,
  pendek: <path className="at-rambut" d="M15 -7C16 -14 9 -20 -1 -19C-12 -18 -18 -10 -16 0C-15 4 -13 7 -10 8C-9 3 -8 0 -6 -4C1 -4 7 -8 15 -7Z" />,
};

/** Badan atlet dalam koordinat rangka (pinggul di 0,0). Gunakan di dalam <svg>. `balik` membetulkan huruf apabila atlet dicerminkan. */
export function Badan({ rumah, gaya, balik = false }: { rumah: Rumah; gaya: Gaya; balik?: boolean }) {
  const r = rangka(gaya), o = ORANG[rumah];
  return (
    <g className="at" data-panjang={o.rambut === "tudung"} style={{ "--h": `var(--${rumah})`, "--hg": `var(--${rumah}-gelap)`, "--k": o.kulit, "--kg": o.gelap } as React.CSSProperties}>
      {BELAKANG.map((b) => <path key={b} data-b={b} d={r[b]} />)}
      <g data-b="dada" transform={r.dada}><rect className="at-nombor" x="-8.5" y="-9" width="17" height="18" rx="2" /><text className="at-huruf" y="5.2" textAnchor="middle" transform={balik ? "scale(-1 1)" : undefined}>{o.huruf}</text></g>
      <g data-b="kepala" transform={r.kepala}>
        <circle r="16" className="at-muka" /><path className="at-muka" d="M14 -3L19 3.5L13 6Z" />
        {RAMBUT[o.rambut]}
        {o.rambut !== "tudung" && <circle className="at-telinga" cx="-4" cy="2.5" r="3.6" />}
        <circle className="at-mata" cx="9" cy="-1" r="1.7" /><path className="at-mulut" d="M7.5 7.5Q10.5 9.8 13 6.8" />
      </g>
      {DEPAN.map((b) => <path key={b} data-b={b} d={r[b]} />)}
    </g>
  );
}

/** Jarak pinggul ke tanah semasa berlari. */
export const TINGGI_LARI = 83;

/**
 * Larikan atlet beberapa kitaran, kemudian berhenti tepat pada gaya asalnya.
 * Mengubah atribut SVG terus, tanpa render semula React.
 */
export function larikan(el: Element, { kitaran = 3, duration = 1.8, delay = 0 } = {}) {
  const fasa = Number(el.getAttribute("data-fasa")), dasar = Number(el.getAttribute("data-dasar"));
  const bahagian = [...el.querySelectorAll<SVGElement>("[data-b]")], k = { p: -kitaran };
  const lukis = () => {
    const r = rangka(lari(fasa + k.p));
    bahagian.forEach((e) => { const b = e.dataset.b as keyof Rangka; e.setAttribute(b === "dada" || b === "kepala" ? "transform" : "d", String(r[b])); });
    el.setAttribute("transform", `translate(0 ${dasar + lantun(fasa + k.p)})`);
  };
  const selesai = () => { k.p = 0; lukis(); };
  return gsap.to(k, { p: 0, duration, delay, ease: "power2.out", onUpdate: lukis, onInterrupt: selesai });
}

/** Seorang atlet dalam SVG sendiri. Tanah berada di dasar kotak. Larian dimainkan semula setiap kali `isyarat` bertukar. */
export default function Atlet({ rumah, gaya = "lari", fasa = 0.94, isyarat, className = "" }: { rumah: Rumah; gaya?: NamaGaya | "lari"; fasa?: number; isyarat?: number; className?: string }) {
  const larian = gaya === "lari", g = larian ? lari(fasa) : GAYA[gaya], ref = useRef<SVGSVGElement>(null), reduced = useReduced();
  const dasar = larian ? 84 - TINGGI_LARI : 84 - rangka(g).bawah;
  useGSAP(() => { if (larian && !reduced && !kurangGerak() && isyarat !== undefined) larikan(ref.current!.querySelector("[data-fasa]")!); }, { scope: ref, dependencies: [isyarat, reduced, larian], revertOnUpdate: true });
  return (
    <svg ref={ref} viewBox="-62 -116 130 200" className={`at-svg ${className}`} aria-hidden="true">
      <g data-fasa={fasa} data-dasar={dasar} transform={`translate(0 ${dasar + (larian ? lantun(fasa) : 0)})`}><Badan rumah={rumah} gaya={g} /></g>
    </svg>
  );
}
