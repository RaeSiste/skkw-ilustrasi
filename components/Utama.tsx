"use client";
import Link from "next/link";
import { GALERI, LAMAN } from "@/lib/data";
import { rumusan, useMata } from "@/lib/mata";
import Babak from "./Babak";
import Gambar from "./Gambar";
import Laman from "./Laman";
import Papan, { ButangCuba } from "./Papan";
import { MataRingkas, Tanda } from "./Tanda";
import "@/app/gaya/utama.css";

/** Halaman utama: kedudukan sebagai larian empat lorong, acara yang sedang berlangsung, empat acara lain, kemudian foto. */
export default function Utama() {
  const { acara, susunan } = useMata(), { tajuk, ayat } = rumusan(susunan), rumah = susunan.map((h) => h.rumah);
  const utama = acara.find((a) => a.status === "Sedang berlangsung") ?? acara[0], lain = acara.filter((a) => a !== utama), foto = ["lompat", "desa", "rumah"].flatMap((f) => GALERI.find((g) => g.f === f) ?? []);
  return (
    <Laman jalur={false}>
      <section className="um" aria-label="Kedudukan rumah sukan">
        <div className="um-kepala">
          <div><h1>{LAMAN.nama}</h1><p className="pendahulu">{LAMAN.sekolah}, {LAMAN.tahun}</p></div>
          <p className="um-depan"><strong>{tajuk}</strong><span>{ayat}</span></p>
        </div>
        <Papan />
        <div className="um-nota"><p className="nota">Semakin jauh pelari, semakin banyak mata rumahnya. Semua mata ialah data contoh.</p><div><ButangCuba /><Link className="butang" href="/kedudukan">Lihat kedudukan penuh</Link></div></div>
      </section>
      <section className="ua" aria-labelledby="tajuk-acara">
        <h2 id="tajuk-acara">Lima acara yang menyumbang mata</h2>
        <article className="ua-utama">
          <Babak jenis={utama.babak} susunan={rumah} />
          <div><Tanda status={utama.status} /><h3><Link href={`/acara/${utama.slug}`}>{utama.nama}</Link></h3><p className="pendahulu">{utama.ringkas}</p><MataRingkas acara={utama} /></div>
        </article>
        <ul className="ua-lain">{lain.map((a) => <li key={a.slug}><div><h3><Link href={`/acara/${a.slug}`}>{a.nama}</Link></h3><p>{a.ringkas}</p></div><Tanda status={a.status} /></li>)}</ul>
      </section>
      <section className="ug" aria-labelledby="tajuk-foto">
        <div><h2 id="tajuk-foto">Foto kejohanan</h2><p className="nota">Gambar contoh buat masa ini.</p></div><Link className="pautan" href="/galeri">Buka galeri foto</Link>
        <div className="ug-foto">{foto.map((g) => <figure key={g.f} style={{ "--ar": g.w / g.h } as React.CSSProperties}><Gambar foto={g} /><figcaption className="nota">Foto: {g.oleh}</figcaption></figure>)}</div>
      </section>
    </Laman>
  );
}
