"use client";
import Link from "next/link";
import { ATAS, GALERI, WARNA } from "@/lib/data";
import { adaMata, jumlah, susun, useMata } from "@/lib/mata";
import Babak from "./Babak";
import Gambar from "./Gambar";
import JadualMata from "./JadualMata";
import Laman from "./Laman";
import { Nombor, useLorong } from "./Papan";
import { Tanda } from "./Tanda";
import "@/app/gaya/satu-acara.css";

/** Mata satu acara sebagai empat lorong, rumah tertinggi dahulu. */
function LorongAcara({ nama, baris }: { nama: string; baris: { rumah: keyof typeof WARNA; nama: string; mata: number; semua: number }[] }) {
  const atas = Math.max(1, ...baris.map((b) => b.mata)), p = baris.map((b) => b.mata / atas), ref = useLorong(p);
  return (
    <ol className="la" data-lorong ref={ref} aria-label={`Mata ${nama}, data contoh`}>
      {baris.map((b, i) => <li key={b.rumah} style={{ "--h": WARNA[b.rumah], "--o": ATAS[b.rumah], "--p": p[i] } as React.CSSProperties}><div className="la-bar"><i /><strong>{b.nama}</strong></div><div className="la-mata"><Nombor n={b.mata} /><small>daripada {b.semua}</small></div></li>)}
    </ol>
  );
}

/** Satu acara: maklumat, mata dan pecahannya, gambar, kemudian acara seterusnya. */
export default function HalamanAcara({ slug }: { slug: string }) {
  const { acara, susunan } = useMata(), i = acara.findIndex((a) => a.slug === slug), a = acara[i];
  if (!a) return null;
  const j = jumlah(a), lepas = acara[(i + 1) % acara.length], foto = GALERI.filter((g) => g.acara === slug), rumah = susunan.map((h) => h.rumah);
  const semua = (r: string) => susunan.find((h) => h.rumah === r)!.mata, sama = a.tarikh === a.masa && a.masa === a.tempat;
  return (
    <Laman>
      <Babak jenis={a.babak} susunan={rumah} label={`Ilustrasi ${a.nama} dengan seorang atlet bagi setiap rumah`} />
      <div className="sc-kepala">
        <div><Tanda status={a.status} /><h1>{a.nama}</h1></div>
        <p className="pendahulu">{a.keterangan}</p>
      </div>
      <section className="sc-info" aria-label="Maklumat acara">
        <dl>
          {sama ? <div><dt>Tarikh, masa dan tempat</dt><dd>{a.tarikh}</dd></div> : <><div><dt>Tarikh</dt><dd>{a.tarikh}</dd></div><div><dt>Masa</dt><dd>{a.masa}</dd></div><div><dt>Tempat</dt><dd>{a.tempat}</dd></div></>}
          <div><dt>Dipertandingkan</dt><dd>{a.pecahan.map((p) => p.nama).join(", ")}</dd></div>
        </dl>
      </section>
      {j ? (
        <section className="sc-mata gelap">
          <div><h2>Mata acara ini</h2><LorongAcara nama={a.nama} baris={susun(j).map((h) => ({ ...h, semua: semua(h.rumah) }))} /><p className="nota">Nombor kecil ialah jumlah mata rumah daripada semua acara. Data contoh, bukan keputusan sebenar.</p></div>
          <div><h2>Pecahan mata</h2><JadualMata tajuk={`Pecahan mata ${a.nama}`} lajur="Pertandingan" baris={a.pecahan.map((p) => ({ kunci: p.nama, nama: p.nama, mata: adaMata(p) ? p.mata : null }))} jumlah={j} /></div>
        </section>
      ) : <section className="sc-mata sc-kosong gelap"><h2>Belum ada mata</h2><p className="pendahulu">Acara ini belum bermula. Mata setiap rumah akan dipaparkan di sini sebaik sahaja keputusan pertama diterima.</p><Link className="pautan" href="/kedudukan">Lihat kedudukan semasa</Link></section>}
      <section className="sc-gambar">
        <div><h2>Gambar</h2><p className="nota">Gambar contoh. Gambar sebenar acara ini akan menggantikannya.</p><Link className="pautan" href="/galeri">Lihat semua gambar</Link></div>
        <div className="sc-foto" data-n={foto.length}>{foto.map((g) => <figure key={g.f} style={{ "--ar": g.w / g.h } as React.CSSProperties}><Gambar foto={g} /><figcaption className="nota">Foto: {g.oleh}</figcaption></figure>)}</div>
      </section>
      <Link className="sc-seterus" href={`/acara/${lepas.slug}`}><Babak jenis={lepas.babak} susunan={rumah} /><span>Acara seterusnya<strong>{lepas.nama}</strong></span></Link>
    </Laman>
  );
}
