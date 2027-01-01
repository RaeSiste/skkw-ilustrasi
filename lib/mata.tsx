"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ACARA, NAMA, RUMAH, TAMBAH, type Acara, type Mata, type Rumah } from "./data";

export type Kedudukan = { rumah: Rumah; nama: string; mata: number; tempat: number };
const kosong = (): Mata => ({ merah: 0, biru: 0, kuning: 0, hijau: 0 });
/** Jumlah mata satu acara, atau null jika belum ada apa-apa yang dipertandingkan. */
export const jumlah = (a: Acara): Mata | null =>
  a.pecahan.some((p) => p.mata) ? a.pecahan.reduce((j, p) => { if (p.mata) RUMAH.forEach((r) => { j[r] += p.mata![r]; }); return j; }, kosong()) : null;
/** Susunan rumah mengikut mata. Mata yang sama berkongsi tempat. */
export const susun = (mata: Mata): Kedudukan[] => {
  const s = RUMAH.map((r) => ({ rumah: r, nama: NAMA[r], mata: mata[r] })).sort((a, b) => b.mata - a.mata);
  return s.map((h) => ({ ...h, tempat: s.findIndex((x) => x.mata === h.mata) + 1 }));
};
const selepas = (langkah: number): Acara[] => {
  const t = kosong();
  for (let i = 0; i < langkah; i++) { const u = TAMBAH[i % TAMBAH.length]; t[u.rumah] += u.mata; }
  return ACARA.map((a) => a.status !== "Sedang berlangsung" ? a : { ...a, pecahan: a.pecahan.map((p, i, s) => i < s.length - 1 || !p.mata ? p : { ...p, mata: { merah: p.mata.merah + t.merah, biru: p.mata.biru + t.biru, kuning: p.mata.kuning + t.kuning, hijau: p.mata.hijau + t.hijau } }) });
};
type Nilai = { acara: Acara[]; susunan: Kedudukan[]; depan: Kedudukan; terkini: string; tambah: () => void };
const Ctx = createContext<Nilai | null>(null);

/** Satu sumber mata untuk semua halaman. Tiga kemas kini contoh masuk sendiri, selepas itu ikut butang. */
export function PembekalMata({ children }: { children: React.ReactNode }) {
  const [n, setN] = useState(0);
  const tambah = useCallback(() => setN((x) => x + 1), []);
  useEffect(() => { if (n >= 3) return; const t = setTimeout(tambah, 8000); return () => clearTimeout(t); }, [n, tambah]);
  const nilai = useMemo<Nilai>(() => {
    const acara = selepas(n), total = kosong();
    acara.forEach((a) => { const j = jumlah(a); if (j) RUMAH.forEach((r) => { total[r] += j[r]; }); });
    const susunan = susun(total), u = n ? TAMBAH[(n - 1) % TAMBAH.length] : null;
    return { acara, susunan, depan: susunan[0], tambah, terkini: u ? `${NAMA[u.rumah]} tambah ${u.mata} mata. ${susunan[0].nama} mendahului.` : "" };
  }, [n, tambah]);
  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>;
}
export const useMata = () => { const v = useContext(Ctx); if (!v) throw new Error("useMata perlu berada dalam PembekalMata"); return v; };
/** Pratonton satu fail membekalkan gambar melalui __GAMBAR. */
export const aset = (f: string) => (globalThis as { __GAMBAR?: Record<string, string> }).__GAMBAR?.[f] ?? `/${f}`;
