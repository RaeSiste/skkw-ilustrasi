import { NAMA, RUMAH, WARNA, type Mata } from "@/lib/data";
type Baris = { kunci: string; nama: React.ReactNode; mata: Mata | null };
/** Jadual mata: satu baris satu acara, satu lajur satu rumah. */
export default function JadualMata({ tajuk, lajur = "Acara", baris, jumlah }: { tajuk: string; lajur?: string; baris: Baris[]; jumlah: Mata | null }) {
  return (
    <table className="jd num">
      <caption className="sr-only">{tajuk}, data contoh</caption>
      <thead><tr><th scope="col">{lajur}</th>{RUMAH.map((r) => <th key={r} scope="col" style={{ "--h": WARNA[r] } as React.CSSProperties}><i />{NAMA[r]}</th>)}</tr></thead>
      <tbody>{baris.map((b) => <tr key={b.kunci}><th scope="row">{b.nama}</th>{b.mata ? RUMAH.map((r) => <td key={r}>{b.mata![r]}</td>) : <td className="tiada" colSpan={4}>Belum dipertandingkan</td>}</tr>)}</tbody>
      {jumlah && <tfoot><tr><th scope="row">Jumlah</th>{RUMAH.map((r) => <td key={r}>{jumlah[r]}</td>)}</tr></tfoot>}
    </table>
  );
}
