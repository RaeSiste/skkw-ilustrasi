import Link from "next/link";
import Atlet from "@/components/Atlet";
import Laman from "@/components/Laman";

export const metadata = { title: "Halaman tidak ditemui" };
export default function TiadaHalaman() {
  return (
    <Laman>
      <div className="kepala-hl td"><div><h1>Halaman tidak ditemui</h1><p className="pendahulu">Alamat ini mungkin salah taip atau sudah berubah.</p><div className="td-pilih"><Link className="butang" href="/">Ke halaman utama</Link><Link className="butang" data-garis href="/acara">Lihat semua acara</Link></div></div><Atlet rumah="biru" gaya="cekak" /></div>
    </Laman>
  );
}
