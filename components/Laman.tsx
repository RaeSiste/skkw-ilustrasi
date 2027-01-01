"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ATAS, LAMAN, RUMAH, WARNA } from "@/lib/data";
import { useMata } from "@/lib/mata";
import { useLenis, useReduced } from "@/lib/motion";
import JalurMata from "./JalurMata";

const MENU = [["/kedudukan", "Kedudukan"], ["/acara", "Acara"], ["/galeri", "Galeri"]] as const;
const Pautan = ({ kini }: { kini?: string }) => MENU.map(([h, t]) => <Link key={h} href={h} className={kini === undefined ? "pautan" : undefined} aria-current={kini === h ? "page" : kini?.startsWith(`${h}/`) ? "true" : undefined}>{t}</Link>);

/** Rangka setiap halaman: menu, ringkasan mata, kandungan dan kaki laman. */
export default function Laman({ children, className = "", jalur = true }: { children: React.ReactNode; className?: string; jalur?: boolean }) {
  const { depan, terkini } = useMata(), kini = usePathname(), reduced = useReduced();
  useLenis(reduced);
  return (
    <div className={`bb lk ${className}`} data-rm={reduced} style={{ "--l": WARNA[depan.rumah], "--on": ATAS[depan.rumah] } as React.CSSProperties}>
      <a className="langkau" href="#kandungan">Terus ke kandungan</a>
      <header className="bar">
        <Link className="jenama" href="/" aria-label={`${LAMAN.nama} ${LAMAN.singkatan}, halaman utama`}>
          <svg viewBox="0 0 30 26" aria-hidden="true">{RUMAH.map((r, i) => <rect key={r} y={i * 7} width={[26, 30, 18, 22][i]} height="5" fill={`var(--${r})`} />)}</svg>{LAMAN.singkatan}
        </Link>
        <nav aria-label="Menu utama"><Pautan kini={kini} /></nav>
      </header>
      {jalur && <JalurMata />}
      <main id="kandungan" tabIndex={-1} className="overflow-x-clip">{children}</main>
      <footer className="kaki gelap">
        <div className="kaki-lorong" aria-hidden="true">{RUMAH.map((r) => <i key={r} style={{ "--h": WARNA[r] } as React.CSSProperties} />)}</div>
        <div className="kaki-isi">
          <div><p className="kaki-nama">{LAMAN.nama}<br />{LAMAN.singkatan} {LAMAN.tahun}</p><p>{LAMAN.sekolah}</p></div>
          <nav aria-label="Menu kaki laman"><Pautan /></nav>
          <p className="nota">Semua mata di laman ini ialah data contoh, bukan keputusan sebenar. Foto pula ialah gambar contoh berlesen Unsplash dan tidak menunjukkan murid sekolah ini.</p>
        </div>
      </footer>
      <p className="sr-only" aria-live="polite">{terkini}</p>
    </div>
  );
}
