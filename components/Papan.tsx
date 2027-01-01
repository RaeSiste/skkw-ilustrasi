"use client";
import { useEffect, useRef, useState } from "react";
import { ATAS, RUMAH, WARNA } from "@/lib/data";
import { useMata } from "@/lib/mata";
import { gsap, kurangGerak, useGSAP, useReduced } from "@/lib/motion";
import Atlet from "./Atlet";

/** Nombor mata yang mengira naik apabila mata bertambah. Jika diganggu, kiraan bersambung dari nombor yang sedang dipaparkan. */
export function Nombor({ n }: { n: number }) {
  const [awal] = useState(n), ref = useRef<HTMLSpanElement>(null), papar = useRef(n), reduced = useReduced();
  useEffect(() => {
    const el = ref.current!, v = { n: papar.current }, tulis = (x: number) => { papar.current = x; el.textContent = String(Math.round(x)); };
    if (reduced || kurangGerak() || v.n === n) { tulis(n); return; }
    const t = gsap.to(v, { n, duration: 0.7, ease: "power2.out", onUpdate: () => tulis(v.n) });
    return () => { t.kill(); };
  }, [n, reduced]);
  return <span className="num"><span className="sr-only">{n} mata</span><span ref={ref} aria-hidden="true">{awal}</span></span>;
}

export function ButangCuba() {
  const { tambah } = useMata();
  return <button type="button" className="butang" data-garis onClick={tambah}>Tambah mata contoh</button>;
}

/**
 * Gerakkan --v setiap <li> dari nilai lama ke --p. Nilai pertama bermula pada 0.
 * Pasangkan pada senarai yang ada atribut data-lorong.
 */
export function useLorong(nilai: number[]) {
  const ref = useRef<HTMLOListElement>(null), lama = useRef<number[] | null>(null), reduced = useReduced(), kunci = nilai.join();
  useGSAP(() => {
    const ol = ref.current!, li = [...ol.children] as HTMLElement[], dari = lama.current;
    ol.dataset.sedia = "";
    lama.current = nilai;
    if (reduced || kurangGerak()) { gsap.killTweensOf(li); li.forEach((e) => e.style.removeProperty("--v")); return; }
    li.forEach((e, i) => { const a = dari ? Number(getComputedStyle(e).getPropertyValue("--v")) || dari[i] : 0; gsap.fromTo(e, { "--v": a }, { "--v": nilai[i], duration: dari ? 0.9 : 1.8, ease: "power2.out", overwrite: true }); });
    return () => { lama.current = null; };
  }, { dependencies: [kunci, reduced] });
  return ref;
}

/** Papan mata: empat lorong, setiap pelari sejauh mata rumahnya. Lorong setiap rumah tetap, jadi tiada yang bertukar tempat. */
export default function Papan() {
  const { susunan, depan } = useMata(), cari = (r: string) => susunan.find((h) => h.rumah === r)!;
  const p = RUMAH.map((r) => (cari(r).mata / depan.mata) * 0.985), ref = useLorong(p);
  return (
    <ol className="lr" data-lorong ref={ref} aria-label="Kedudukan rumah, data contoh">
      {RUMAH.map((r, i) => {
        const h = cari(r);
        return (
          <li key={r} style={{ "--h": WARNA[r], "--o": ATAS[r], "--p": p[i] } as React.CSSProperties}>
            <div className="lr-isi" />
            <div className="lr-teks"><span className="lr-mata"><Nombor n={h.mata} /></span><span className="lr-nama"><strong>{h.nama}</strong><small>Tempat {h.tempat}</small></span></div>
            <div className="lr-hujung"><Atlet rumah={r} fasa={[0.94, 0.06, 0.44, 0.56][i]} isyarat={h.mata} /></div>
          </li>
        );
      })}
    </ol>
  );
}
