"use client";
import { useRef } from "react";
import Link from "next/link";
import { ATAS, GALERI, WARNA } from "@/lib/data";
import { aset, jumlah, susun, useMata } from "@/lib/mata";
import { gsap, useGSAP, useReduced } from "@/lib/motion";
import JadualMata from "./JadualMata";
import Laman from "./Laman";
import { Nombor } from "./Papan";
import Babak from "./Rajah";
import { Tanda } from "./SenaraiAcara";

/** Satu acara: maklumat, gambar, kemudian mata acara ini dan sumbangannya kepada jumlah rumah. */
export default function HalamanAcara({ slug }: { slug: string }) {
  const { acara, susunan } = useMata(), reduced = useReduced(), kepala = useRef<HTMLDivElement>(null);
  const i = acara.findIndex((a) => a.slug === slug), a = acara[i];
  useGSAP(() => { if (!reduced) gsap.from(".rj-atlet", { xPercent: -120, duration: 0.95, ease: "power3.out", stagger: { each: 0.08, from: "end" } }); }, { scope: kepala, dependencies: [reduced] });
  if (!a) return null;
  const j = jumlah(a), s = j ? susun(j) : [], lepas = acara[(i + 1) % acara.length], foto = GALERI.filter((g) => g.acara === slug), rumah = susunan.map((h) => h.rumah);
  const total = (r: string) => susunan.find((h) => h.rumah === r)!.mata;
  return (
    <Laman>
      <div className="ac-kepala" ref={kepala}>
        <Babak jenis={a.babak} susunan={rumah} label={`Ilustrasi ${a.nama}, empat rumah ikut kedudukan semasa`} />
        <div className="ac-tajuk"><Tanda status={a.status} /><h1>{a.nama}</h1></div>
      </div>
      <section className="ac-info">
        <div><h2>Maklumat acara</h2><p className="ac-ket">{a.keterangan}</p></div>
        <dl className="ac-maklumat">
          <div><dt>Tarikh</dt><dd>{a.tarikh}</dd></div><div><dt>Masa</dt><dd>{a.masa}</dd></div><div><dt>Tempat</dt><dd>{a.tempat}</dd></div><div><dt>Pecahan</dt><dd>{a.pecahan.map((p) => p.nama).join(", ")}</dd></div>
        </dl>
      </section>
      <section className="ac-gambar">
        <h2>Gambar</h2>
        <div className="ac-foto2" data-n={foto.length}>{foto.map((g) => <figure key={g.f}><img src={aset(`galeri/${g.f}.webp`)} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" /><figcaption>Gambar contoh. Foto: {g.oleh}</figcaption></figure>)}</div>
        <p className="hl-contoh">Gambar sebenar acara ini akan menggantikan gambar contoh. <Link href="/galeri">Lihat semua gambar</Link></p>
      </section>
      <section className="ac-mata">
        <div>
          <h2>Mata acara ini</h2>
          {j ? (
            <ol className="ac-baris" aria-label={`Mata ${a.nama}, data contoh`}>
              {s.map((h) => <li key={h.rumah} style={{ "--h": WARNA[h.rumah], "--o": ATAS[h.rumah] } as React.CSSProperties}><i style={{ transform: `scaleX(${0.58 * (h.mata / Math.max(1, s[0].mata))})` }} /><strong>{h.nama}</strong><span className="ac-jum"><Nombor n={h.mata} /><small>daripada {total(h.rumah)}</small></span></li>)}
            </ol>
          ) : <p className="hl-contoh">Acara ini belum bermula. Mata setiap rumah akan dipaparkan di sini sebaik sahaja keputusan pertama masuk.</p>}
          {j && <p className="hl-contoh">Nombor kedua ialah jumlah mata rumah daripada semua acara. Data contoh, bukan keputusan sebenar.</p>}
        </div>
        <div>
          <h2>Pecahan mata</h2>
          <JadualMata tajuk={`Pecahan mata ${a.nama}`} baris={a.pecahan.map((p) => ({ kunci: p.nama, nama: p.nama, mata: p.mata && Object.values(p.mata).some(Boolean) ? p.mata : null }))} jumlah={j} />
        </div>
      </section>
      <Link className="ac-seterus" href={`/acara/${lepas.slug}`}><Babak jenis={lepas.babak} susunan={rumah} /><span>Acara seterusnya<strong>{lepas.nama}</strong></span></Link>
    </Laman>
  );
}
