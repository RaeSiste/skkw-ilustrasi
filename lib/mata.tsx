"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ACARA, NAMA, RUMAH, TAMBAH, type Acara, type Mata, type Pecahan, type Rumah } from "./data";

export type Kedudukan = { rumah: Rumah; nama: string; mata: number; tempat: number };
const kosong = (): Mata => ({ merah: 0, biru: 0, kuning: 0, hijau: 0 });
/** Benar jika pecahan ini sudah menghasilkan mata. Semua sifar bermaksud belum dipertandingkan. */
export const adaMata = (p: Pecahan): boolean => !!p.mata && RUMAH.some((r) => p.mata![r] > 0);
/** Jumlah mata satu acara, atau null jika belum ada mata. */
export const jumlah = (a: Acara): Mata | null =>
  a.pecahan.some(adaMata) ? a.pecahan.reduce((j, p) => { if (p.mata) RUMAH.forEach((r) => { j[r] += p.mata![r]; }); return j; }, kosong()) : null;
/** Susunan rumah mengikut mata. Mata yang sama berkongsi tempat. */
export const susun = (mata: Mata): Kedudukan[] => {
  const s = RUMAH.map((r) => ({ rumah: r, nama: NAMA[r], mata: mata[r] })).sort((a, b) => b.mata - a.mata);
  return s.map((h) => ({ ...h, tempat: s.findIndex((x) => x.mata === h.mata) + 1 }));
};
const senarai = (n: string[]) => n.length < 2 ? n.join("") : `${n.slice(0, -1).join(", ")} dan ${n.at(-1)}`;
/** Ayat kedudukan yang betul walaupun dua rumah atau lebih berkongsi tempat pertama. */
export const rumusan = (s: Kedudukan[]): { tajuk: string; ayat: string } => {
  const depan = s.filter((h) => h.tempat === 1), kejar = s.filter((h) => h.mata === s[depan.length]?.mata);
  if (!kejar.length) return { tajuk: "Semua rumah seri", ayat: `Setiap rumah mempunyai ${s[0].mata} mata.` };
  if (depan.length > 1) return { tajuk: `${senarai(depan.map((h) => h.nama))} seri`, ayat: `Berkongsi tempat pertama dengan ${s[0].mata} mata.` };
  return { tajuk: `${s[0].nama} mendahului`, ayat: `${s[0].mata - kejar[0].mata} mata di hadapan ${senarai(kejar.map((h) => h.nama))}.` };
};
/** Mata contoh daripada butang "Tambah mata contoh" masuk ke pecahan terakhir acara yang sedang berlangsung. */
const selepas = (langkah: number): Acara[] => {
  if (!langkah) return ACARA;
  const t = kosong();
  for (let i = 0; i < langkah; i++) { const u = TAMBAH[i % TAMBAH.length]; t[u.rumah] += u.mata; }
  return ACARA.map((a) => a.status !== "Sedang berlangsung" ? a : { ...a, pecahan: a.pecahan.map((p, i, s) => i < s.length - 1 || !p.mata ? p : { ...p, mata: Object.fromEntries(RUMAH.map((r) => [r, p.mata![r] + t[r]])) as Mata }) });
};
type Nilai = { acara: Acara[]; susunan: Kedudukan[]; depan: Kedudukan; terkini: string; tambah: () => void };
const Ctx = createContext<Nilai | null>(null);

/** Satu sumber mata untuk semua halaman. Mata hanya berubah apabila butang contoh ditekan, tidak pernah dengan sendiri. */
export function PembekalMata({ children }: { children: React.ReactNode }) {
  const [n, setN] = useState(0);
  const tambah = useCallback(() => setN((x) => x + 1), []);
  const nilai = useMemo<Nilai>(() => {
    const acara = selepas(n), total = kosong();
    acara.forEach((a) => { const j = jumlah(a); if (j) RUMAH.forEach((r) => { total[r] += j[r]; }); });
    const susunan = susun(total), u = n ? TAMBAH[(n - 1) % TAMBAH.length] : null;
    return { acara, susunan, depan: susunan[0], tambah, terkini: u ? `${NAMA[u.rumah]} mendapat ${u.mata} mata contoh. ${rumusan(susunan).tajuk}.` : "" };
  }, [n, tambah]);
  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>;
}
export const useMata = () => { const v = useContext(Ctx); if (!v) throw new Error("useMata perlu berada dalam PembekalMata"); return v; };
/** Pratonton satu fail membekalkan gambar melalui __GAMBAR. */
export const aset = (f: string) => (globalThis as { __GAMBAR?: Record<string, string> }).__GAMBAR?.[f] ?? `/${f}`;
