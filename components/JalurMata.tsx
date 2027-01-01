"use client";
import Link from "next/link";
import { ATAS, WARNA } from "@/lib/data";
import { useMata } from "@/lib/mata";
import { Nombor } from "./Papan";

/** Ringkasan mata di bawah menu. Ikut skrol, jadi tidak pernah menutup kandungan. */
export default function JalurMata() {
  const { susunan } = useMata();
  return (
    <Link href="/kedudukan" className="ringkas" aria-label={`Kedudukan keseluruhan, data contoh: ${susunan.map((h) => `${h.nama} ${h.mata}`).join(", ")}. Lihat kedudukan penuh.`}>
      {susunan.map((h) => <span key={h.rumah} data-rumah={h.rumah} style={{ "--h": WARNA[h.rumah], "--o": ATAS[h.rumah] } as React.CSSProperties} aria-hidden="true"><b>{h.nama}</b><Nombor n={h.mata} /></span>)}
    </Link>
  );
}
