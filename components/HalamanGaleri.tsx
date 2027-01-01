"use client";
import { useEffect, useRef, useState } from "react";
import { ACARA, GALERI } from "@/lib/data";
import Gambar from "./Gambar";
import Laman from "./Laman";
import "@/app/gaya/galeri.css";

const nama = (slug: string) => ACARA.find((a) => a.slug === slug)?.nama ?? "";
const Anak = ({ kiri = false }: { kiri?: boolean }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={kiri ? "M15 5L8 12L15 19" : "M9 5L16 12L9 19"} /></svg>;

export default function HalamanGaleri() {
  const [tapis, setTapis] = useState("semua"), [buka, setBuka] = useState<number | null>(null), dlg = useRef<HTMLDialogElement>(null);
  const papar = GALERI.filter((g) => tapis === "semua" || g.acara === tapis), besar = buka === null ? null : papar[buka];
  const terbuka = buka !== null;
  const alih = (n: number) => setBuka((b) => b === null ? b : (b + n + papar.length) % papar.length);
  // Halaman di belakang tidak boleh diskrol semasa foto besar dibuka.
  useEffect(() => {
    if (!terbuka) return;
    const s = document.documentElement.style, bar = innerWidth - document.documentElement.clientWidth;
    s.overflow = "hidden"; s.paddingRight = `${bar}px`;
    return () => { s.overflow = ""; s.paddingRight = ""; };
  }, [terbuka]);
  return (
    <Laman>
      <div className="kepala-hl"><h1>Galeri foto</h1><p className="pendahulu">Semua foto di sini ialah gambar contoh. Foto sebenar kejohanan akan menggantikannya.</p></div>
      <div className="gr">
        <div className="gr-tapis" role="group" aria-label="Tapis foto mengikut acara">
          {[{ slug: "semua", nama: "Semua" }, ...ACARA].map((a) => <button type="button" key={a.slug} aria-pressed={tapis === a.slug} onClick={() => setTapis(a.slug)}>{a.nama}</button>)}
        </div>
        <p className="sr-only" aria-live="polite">{papar.length} foto dipaparkan</p>
        <ul className="gr-foto">
          {papar.map((g, i) => (
            <li key={g.f} style={{ "--ar": g.w / g.h } as React.CSSProperties}>
              <figure>
                <button type="button" aria-label={`Besarkan foto: ${g.alt}`} onClick={() => { setBuka(i); dlg.current?.showModal(); }}><Gambar foto={g} segera={i < 3} /></button>
                <figcaption><strong>{nama(g.acara)}</strong><span className="nota">Foto: {g.oleh}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {!papar.length && <p className="pendahulu">Belum ada foto untuk acara ini.</p>}
      </div>
      <dialog ref={dlg} className="gr-besar gelap" aria-label="Foto besar" data-lenis-prevent onClose={() => setBuka(null)} onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") alih(1); if (e.key === "ArrowLeft") alih(-1); }}>
        {besar && (
          <>
            <Gambar key={besar.f} foto={besar} segera />
            <div className="gr-kawal">
              <p aria-live="polite"><strong>{nama(besar.acara)}</strong><span className="nota">Gambar contoh. Foto: {besar.oleh}</span></p>
              <div>
                {papar.length > 1 && <><button type="button" aria-label="Foto sebelumnya" onClick={() => alih(-1)}><Anak kiri /></button><span className="num">{buka! + 1} / {papar.length}</span><button type="button" aria-label="Foto seterusnya" onClick={() => alih(1)}><Anak /></button></>}
                <button type="button" className="gr-tutup" onClick={() => dlg.current?.close()}>Tutup</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </Laman>
  );
}
