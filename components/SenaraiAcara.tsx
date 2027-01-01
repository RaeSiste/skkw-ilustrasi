"use client";
import Link from "next/link";
import { useMata } from "@/lib/mata";
import Babak from "./Babak";
import Laman from "./Laman";
import { MataRingkas, Tanda } from "./Tanda";
import "@/app/gaya/acara.css";

export default function SenaraiAcara() {
  const { acara, susunan } = useMata(), rumah = susunan.map((h) => h.rumah);
  return (
    <Laman>
      <div className="kepala-hl"><h1>Lima acara</h1><p className="pendahulu">Mata daripada setiap acara dijumlahkan untuk menentukan kedudukan rumah.</p></div>
      <ol className="sa2">
        {acara.map((a) => (
          <li key={a.slug}>
            <Babak jenis={a.babak} susunan={rumah} />
            <div className="sa2-teks"><Tanda status={a.status} /><h2><Link href={`/acara/${a.slug}`}>{a.nama}</Link></h2><p className="pendahulu">{a.ringkas}</p><MataRingkas acara={a} /></div>
          </li>
        ))}
      </ol>
    </Laman>
  );
}
export { Tanda };
