import Link from "next/link";
import Laman from "@/components/Laman";
export default function TiadaHalaman() {
  return <Laman><div className="hl"><h1>Halaman tiada</h1><p className="kd-ayat">Pautan ini mungkin sudah berubah. <Link href="/acara" style={{ textDecoration: "underline" }}>Lihat semua acara</Link></p></div></Laman>;
}
