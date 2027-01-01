"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ATAS, LAMAN, WARNA } from "@/lib/data";
import JalurMata from "./JalurMata";
import { useMata } from "@/lib/mata";
import { useLenis, useReduced } from "@/lib/motion";

const MENU = [["/kedudukan", "Kedudukan"], ["/acara", "Acara"], ["/galeri", "Galeri"]] as const;

/** Rangka setiap halaman: menu, warna rumah yang mendahului, skrol dan kaki laman. */
export default function Laman({ children, className = "", jalur = true }: { children: React.ReactNode; className?: string; jalur?: boolean }) {
  const { depan, terkini } = useMata(), kini = usePathname(), reduced = useReduced();
  useLenis(reduced);
  return (
    <div className={`bb ${className}`} data-rm={reduced} data-jalur={jalur} style={{ "--l": WARNA[depan.rumah], "--on": ATAS[depan.rumah] } as React.CSSProperties}>
      <a className="bb-langkau" href="#kandungan">Terus ke kandungan</a>
      <header className="bb-bar">
        <Link className="bb-jenama" href="/" aria-label={`${LAMAN.nama} ${LAMAN.singkatan}, halaman utama`}>{LAMAN.singkatan}</Link>
        <nav aria-label="Menu utama">{MENU.map(([h, t]) => <Link key={h} href={h} aria-current={kini.startsWith(h) ? "page" : undefined}>{t}</Link>)}</nav>
      </header>
      <main id="kandungan" className="overflow-x-clip">{children}</main>
      <footer className="bb-kaki">
        <p className="bb-kaki-nama">{LAMAN.nama}<br />{LAMAN.singkatan} {LAMAN.tahun}</p>
        <div>
          <p>{LAMAN.sekolah}</p>
          <p>Semua mata dalam laman ini ialah data contoh. Ilustrasi dilukis daripada foto berlesen Unsplash, dan semua foto ialah gambar contoh, bukan murid sekolah.</p>
        </div>
      </footer>
      {jalur && <JalurMata />}
      <p className="sr-only" aria-live="polite">{terkini}</p>
    </div>
  );
}
