"use client";
import { useEffect, useRef, useState } from "react";
import { ATAS, WARNA } from "@/lib/data";
import { useMata } from "@/lib/mata";
import { gsap, useReduced } from "@/lib/motion";

/** Nombor mata yang mengira naik apabila mata bertambah. */
export function Nombor({ n }: { n: number }) {
  const [awal] = useState(n), ref = useRef<HTMLSpanElement>(null), lama = useRef(n), reduced = useReduced();
  useEffect(() => {
    const el = ref.current!, v = { n: lama.current }; lama.current = n;
    if (reduced || v.n === n) { el.textContent = String(n); return; }
    const t = gsap.to(v, { n, duration: 0.7, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(v.n)); } });
    return () => { t.kill(); el.textContent = String(n); };
  }, [n, reduced]);
  return <span className="num"><span className="sr-only">{n} mata</span><span ref={ref} aria-hidden="true">{awal}</span></span>;
}
export function ButangCuba() {
  const { tambah } = useMata();
  return <button className="bb-cuba" onClick={tambah}>Cuba tambah mata</button>;
}
export default function Papan() {
  const { susunan } = useMata();
  return (
    <div className="bb-papan">
      <div className="bb-nota"><p>Data contoh</p><ButangCuba /></div>
      <ol aria-label="Kedudukan rumah, data contoh">
        {susunan.map((h, i) => (
          <li key={h.rumah} data-lead={i === 0} style={{ "--h": WARNA[h.rumah], "--o": ATAS[h.rumah], "--r": i } as React.CSSProperties}>
            <strong>{h.nama}</strong>{i === 0 && <em>Mendahului</em>}<Nombor n={h.mata} />
          </li>
        ))}
      </ol>
    </div>
  );
}
