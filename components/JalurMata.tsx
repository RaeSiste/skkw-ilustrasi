"use client";
import Link from "next/link";
import { ATAS, WARNA } from "@/lib/data";
import { useMata } from "@/lib/mata";
import { Nombor } from "./Papan";
/** Jalur kecil di bawah skrin: kedudukan keseluruhan sentiasa nampak, dan membuka halaman kedudukan penuh. */
export default function JalurMata() {
  const { susunan } = useMata();
  return (
    <Link href="/kedudukan" className="jm" aria-label={`Kedudukan keseluruhan, data contoh: ${susunan.map((h) => `${h.nama} ${h.mata}`).join(", ")}. Buka kedudukan penuh.`}>
      {susunan.map((h, i) => <span key={i} style={{ "--h": WARNA[h.rumah], "--o": ATAS[h.rumah] } as React.CSSProperties} aria-hidden="true"><b>{h.nama}</b><Nombor key={h.rumah} n={h.mata} /></span>)}
    </Link>
  );
}
