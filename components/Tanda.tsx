import { ATAS, WARNA, type Acara } from "@/lib/data";
import { jumlah, susun } from "@/lib/mata";

/** Status acara. Bentuk bulatan berubah bersama teks, jadi status tidak bergantung pada warna. */
export const Tanda = ({ status }: { status: string }) => <span className="tanda" data-status={status}>{status}</span>;

/** Mata satu acara dalam empat kotak kecil, tertinggi dahulu. */
export function MataRingkas({ acara }: { acara: Acara }) {
  const j = jumlah(acara);
  if (!j) return <p className="nota">Mata akan dipaparkan selepas acara bermula.</p>;
  return <ul className="mr" aria-label={`Mata ${acara.nama}, data contoh`}>{susun(j).map((h) => <li key={h.rumah} style={{ "--h": WARNA[h.rumah], "--o": ATAS[h.rumah] } as React.CSSProperties}><span>{h.nama}</span><b className="num">{h.mata}</b></li>)}</ul>;
}
