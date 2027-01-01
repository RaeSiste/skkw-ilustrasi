import type { Foto } from "@/lib/data";
import { aset } from "@/lib/mata";

/** Foto dengan saiz sebenar supaya halaman tidak melompat. <img> biasa digunakan kerana pratonton satu fail (preview/) tiada pengoptimum gambar Next. */
export default function Gambar({ foto, segera = false }: { foto: Foto; segera?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={aset(`galeri/${foto.f}.webp`)} alt={foto.alt} width={foto.w} height={foto.h} loading={segera ? "eager" : "lazy"} decoding="async" />;
}
