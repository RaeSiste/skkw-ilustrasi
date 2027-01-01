"use client";
import { useRef } from "react";
import Link from "next/link";
import { ATAS, RUMAH, WARNA, type Mata } from "@/lib/data";
import { jumlah, useMata } from "@/lib/mata";
import { gsap, useGSAP, useReduced } from "@/lib/motion";
import JadualMata from "./JadualMata";
import Laman from "./Laman";
import { Atlet } from "./Rajah";
import { ButangCuba, Nombor } from "./Papan";

export default function HalamanKedudukan() {
  const { acara, susunan, depan } = useMata(), reduced = useReduced(), root = useRef<HTMLDivElement>(null);
  const kedua = susunan[1], beza = depan.mata - kedua.mata;
  const total = Object.fromEntries(susunan.map((h) => [h.rumah, h.mata])) as Mata;
  // Atlet mendarat di atas tiang pertama setiap kali rumah di tempat pertama bertukar.
  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo(".kd-atlet", { xPercent: -70, yPercent: -60, rotation: -14 }, { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.9, ease: "power3.out" });
  }, { scope: root, dependencies: [depan.rumah, reduced] });
  return (
    <Laman jalur={false}>
      <div className="hl" ref={root}>
        <h1>{depan.nama} mendahului</h1>
        <p className="kd-ayat">{beza ? `${beza} mata di depan ${kedua.nama}.` : `Mata sama dengan ${kedua.nama}.`}</p>
        <div className="kd-pentas" role="list" aria-label="Jumlah mata empat rumah, data contoh">
          <div className="kd-atlet" aria-hidden="true"><Atlet jenis="lompat" /></div>
          {RUMAH.map((r) => {
            const h = susunan.find((x) => x.rumah === r)!, t = susunan.indexOf(h);
            return <div key={r} role="listitem" className="kd-tiang" style={{ "--h": WARNA[r], "--o": ATAS[r], "--r": t, "--p": h.mata / depan.mata, order: t } as React.CSSProperties}><i /><div><strong>{h.nama}</strong><Nombor n={h.mata} /></div></div>;
          })}
        </div>
        <div className="bb-nota" style={{ paddingLeft: 0 }}><p>Data contoh</p><ButangCuba /></div>
        <section className="kd-jadual">
          <h2>Dari mana mata datang</h2>
          <JadualMata tajuk="Mata setiap acara" jumlah={total} baris={acara.map((a) => ({ kunci: a.slug, nama: <Link href={`/acara/${a.slug}`}>{a.nama}</Link>, mata: jumlah(a) }))} />
        </section>
      </div>
    </Laman>
  );
}
