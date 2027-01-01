"use client";
import Link from "next/link";
import { ATAS, RUMAH, WARNA, type Mata } from "@/lib/data";
import { jumlah, rumusan, useMata } from "@/lib/mata";
import Atlet from "./Atlet";
import JadualMata from "./JadualMata";
import Laman from "./Laman";
import { ButangCuba, Nombor, useLorong } from "./Papan";
import "@/app/gaya/kedudukan.css";

const GAYA_TEMPAT = ["sorak", "tepuk", "lambai", "cekak"] as const;

/** Kedudukan: empat tiang setinggi mata rumah, atlet setiap rumah berdiri di atasnya. */
export default function HalamanKedudukan() {
  const { acara, susunan, depan } = useMata(), { tajuk, ayat } = rumusan(susunan);
  const total = Object.fromEntries(susunan.map((h) => [h.rumah, h.mata])) as Mata, p = RUMAH.map((r) => total[r] / depan.mata), ref = useLorong(p);
  return (
    <Laman jalur={false}>
      <div className="kd2-atas">
        <div className="kepala-hl"><h1>{tajuk}</h1><p className="pendahulu">{ayat}</p></div>
        <ol className="kd2" data-lorong ref={ref} aria-label="Jumlah mata empat rumah, data contoh">
          {RUMAH.map((r, i) => {
            const t = susunan.findIndex((h) => h.rumah === r), h = susunan[t];
            return (
              <li key={r} style={{ "--h": WARNA[r], "--o": ATAS[r], "--r": t, "--p": p[i] } as React.CSSProperties}>
                <div className="kd2-tiang" /><div className="kd2-orang"><Atlet rumah={r} gaya={GAYA_TEMPAT[h.tempat - 1]} /><div className="kd2-teks"><strong>{h.nama}</strong><Nombor n={h.mata} /><small>Tempat {h.tempat}</small></div></div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="kd2-nota"><p className="nota">Data contoh, bukan keputusan sebenar.</p><ButangCuba /></div>
      <section className="kd2-jadual">
        <h2>Mata daripada setiap acara</h2>
        <JadualMata tajuk="Mata setiap rumah mengikut acara" jumlah={total} baris={acara.map((a) => ({ kunci: a.slug, nama: <Link href={`/acara/${a.slug}`}>{a.nama}</Link>, mata: jumlah(a) }))} />
      </section>
    </Laman>
  );
}
