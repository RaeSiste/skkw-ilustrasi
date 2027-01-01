"use client";
import Link from "next/link";
import { useMata } from "@/lib/mata";
import Laman from "./Laman";
import Babak from "./Rajah";

export const Tanda = ({ status }: { status: string }) => <span className="tanda" data-live={status === "Sedang berlangsung"}>{status}</span>;
export default function SenaraiAcara() {
  const { acara, susunan } = useMata(), rumah = susunan.map((h) => h.rumah);
  return (
    <Laman>
      <div className="hl" style={{ paddingBottom: 0 }}>
        <h1>Lima acara</h1>
        <ol className="sa">{acara.map((a) => <li key={a.slug}><Babak jenis={a.babak} susunan={rumah} /><Link href={`/acara/${a.slug}`}><Tanda status={a.status} /><h2>{a.nama}</h2></Link></li>)}</ol>
      </div>
    </Laman>
  );
}
