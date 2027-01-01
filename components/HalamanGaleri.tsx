"use client";
import { useRef, useState } from "react";
import { ACARA, GALERI, type Foto } from "@/lib/data";
import { aset } from "@/lib/mata";
import Laman from "./Laman";

const nama = (slug: string) => ACARA.find((a) => a.slug === slug)?.nama ?? "";
export default function HalamanGaleri() {
  const [tapis, setTapis] = useState("semua"), [buka, setBuka] = useState<Foto | null>(null), dlg = useRef<HTMLDialogElement>(null);
  const papar = GALERI.filter((g) => tapis === "semua" || g.acara === tapis);
  return (
    <Laman>
      <div className="hl">
        <h1>Galeri foto</h1>
        <p className="hl-contoh">Foto di bawah ialah gambar contoh. Foto sebenar kejohanan akan menggantikannya.</p>
        <div className="gl-tapis" role="group" aria-label="Tapis ikut acara">
          {[{ slug: "semua", nama: "Semua" }, ...ACARA].map((a) => <button key={a.slug} aria-pressed={tapis === a.slug} onClick={() => setTapis(a.slug)}>{a.nama}</button>)}
        </div>
        <div className="gl">
          {papar.map((g) => (
            <figure key={g.f} data-tegak={g.h > g.w}>
              <button aria-label={`Besarkan foto: ${g.alt}`} onClick={() => { setBuka(g); dlg.current?.showModal(); }}><img src={aset(`galeri/${g.f}.webp`)} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" /></button>
              <figcaption>{nama(g.acara)}. Gambar contoh, foto: {g.oleh}</figcaption>
            </figure>
          ))}
          {!papar.length && <p className="gl-kosong">Belum ada foto untuk acara ini.</p>}
        </div>
      </div>
      <dialog ref={dlg} className="gl-besar" aria-label="Foto besar" data-lenis-prevent onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}>
        {buka && <><img src={aset(`galeri/${buka.f}.webp`)} alt={buka.alt} width={buka.w} height={buka.h} /><div><p>{nama(buka.acara)}. Gambar contoh, foto: {buka.oleh}</p><button onClick={() => dlg.current?.close()}>Tutup</button></div></>}
      </dialog>
    </Laman>
  );
}
