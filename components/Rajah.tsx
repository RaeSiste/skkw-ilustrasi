import { WARNA, type Babak as Jenis, type Rumah } from "@/lib/data";
import R from "@/lib/ilustrasi.json";

type Bentuk = { w: number; h: number; badan: string; cerah: string; bola?: number[]; lembing?: number[] };
const BENTUK = R as Record<string, Bentuk>;
const INK = "#0a0b10";

/** Satu atlet. Rumah di depan dilukis penuh (hitam putih, garis putih); rumah lain ialah bentuk rata warna rumah. */
export function Atlet({ jenis, rumah }: { jenis: string; rumah?: Rumah }) {
  const b = BENTUK[jenis], isi = rumah ? WARNA[rumah] : INK, t = b.h / 130;
  const lembing = b.lembing && `M${b.lembing[0]} ${b.lembing[1] - 9}L${b.lembing[2]} ${b.lembing[3]}L${b.lembing[0]} ${b.lembing[1] + 15}Z`;
  return (
    <svg viewBox={`0 0 ${b.w} ${b.h}`} className="rj-atlet" aria-hidden="true">
      {lembing && <path d={lembing} fill={rumah ? isi : "#fff"} stroke={INK} strokeWidth={t} className="rj-isi" />}
      {!rumah && <path d={b.badan} fill="none" stroke="#fff" strokeWidth={b.h / 34} strokeLinejoin="round" />}
      <path d={b.badan} style={{ fill: isi }} stroke={rumah ? INK : "none"} strokeWidth={t} className="rj-isi" />
      {!rumah && <path d={b.cerah} fill="#fff" />}
      {b.bola && !rumah && <g transform={`translate(${b.bola[0]} ${b.bola[1]})`}><circle r={b.bola[2]} fill="#fff" stroke={INK} strokeWidth="10" /><path d="M0 -28L27 -9L17 23H-17L-27 -9ZM0 -28V-76M27 -9L72 -24M17 23L44 62M-17 23L-44 62M-27 -9L-72 -24" fill={INK} stroke={INK} strokeWidth="8" /></g>}
    </svg>
  );
}
/** Wau bulan: sayap lebar, badan, bulan sabit rapat di bawah sayap, jambul di hujung sayap. */
export function Wau({ rumah }: { rumah?: Rumah }) {
  const garis = rumah ? INK : "#fff", t = rumah ? 5 : 9;
  return (
    <svg viewBox="0 0 400 440" className="rj-atlet" aria-hidden="true">
      <path d="M200 300Q190 1100 -160 2600" fill="none" stroke="#fff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <g stroke={garis} strokeWidth={t} strokeLinejoin="round" strokeLinecap="round" style={{ fill: rumah ? WARNA[rumah] : INK }} className="rj-isi">
        <path d="M6 92L-14 168M6 92L4 176M6 92L22 164M394 92L414 168M394 92L396 176M394 92L378 164" fill="none" />
        <path d="M112 34Q200 -22 288 34L270 52Q200 14 130 52Z" />
        <path d="M84 214C34 300 84 424 200 424C316 424 366 300 316 214C322 292 276 344 200 344C124 344 78 292 84 214Z" />
        <path d="M200 20C226 90 244 200 236 262C232 306 216 344 200 372C184 344 168 306 164 262C156 200 174 90 200 20Z" />
        <path d="M200 62C268 42 340 62 394 92C360 150 290 196 200 196C110 196 40 150 6 92C60 62 132 42 200 62Z" />
      </g>
      <g fill="#fff">
        <path d="M200 76C214 96 214 112 200 128C186 112 186 96 200 76ZM200 182C214 166 214 150 200 134C186 150 186 166 200 182Z" />
        {[1, -1].map((k) => <g key={k} transform={`translate(200 0) scale(${k} 1)`}>
          <path d="M8 131C22 112 42 106 62 112C52 132 30 140 8 131Z" /><path d="M36 92C62 70 98 68 124 82C100 84 88 104 64 102C52 100 44 98 36 92Z" /><path d="M78 116C104 96 136 92 166 96C142 110 132 132 104 134C92 132 84 126 78 116Z" /><path d="M28 168C50 142 74 142 104 146C84 164 58 180 28 182Z" />
          <path d="M26 364C60 360 92 340 112 306C112 350 76 388 32 398C44 386 40 374 26 364Z" />
        </g>)}
        <path d="M200 214C216 238 216 262 200 288C184 262 184 238 200 214ZM200 356C218 372 218 392 200 408C182 392 182 372 200 356Z" />
      </g>
    </svg>
  );
}
const POKOK = "M0 300V128C30 96 62 104 84 120C96 62 168 48 204 92C236 58 300 66 318 112C352 88 402 96 420 132C470 118 498 132 520 158C560 92 640 76 690 118C716 84 786 82 812 126C856 112 888 124 908 150C944 100 1020 92 1056 130C1086 62 1180 52 1216 104C1262 78 1322 90 1340 130C1386 96 1452 102 1480 140C1520 120 1572 120 1600 138V300Z";
export const Pokok = ({ className = "" }: { className?: string }) => (
  <svg className={`rj-pokok ${className}`} viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true"><path d={POKOK} className="rj-gelap" /><path d="M0 300V206C120 190 210 214 330 200C520 178 640 216 820 202C1010 186 1180 214 1330 198C1450 188 1530 202 1600 196V300Z" className="rj-gelap2" /></svg>
);
export const Trek = ({ className = "" }: { className?: string }) => (
  <svg className={`rj-tanah ${className}`} viewBox="0 0 2000 700" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H2000V700H0Z" className="rj-lantai" />
    {[26, 66, 122, 196, 292, 414, 566].map((y, i) => <path key={y} d={`M0 ${y}L2000 ${y * 1.34}V${y * 1.34 + 3 + i * 2.6}L0 ${y + 2 + i * 2}Z`} fill="#fff" />)}</svg>
);
const Padang = ({ gol }: { gol?: boolean }) => (
  <svg className="rj-tanah" viewBox="0 0 2000 700" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H2000V700H0Z" className="rj-lantai" /><path d="M0 60H2000V130H0ZM0 230H2000V370H0ZM0 540H2000V700H0Z" className="rj-jalur" />
    {gol ? <path d="M-20 150H2020M1000 150L900 720M1000 420m-380 0a380 120 0 1 0 760 0a380 120 0 1 0 -760 0" className="rj-garis" /> : <path d="M1120 720L1420 0M1420 0L2050 420" className="rj-garis" />}</svg>
);
/** Babak setiap acara. Susunan empat rumah ikut kedudukan semasa: yang mendahului di depan. */
export default function Babak({ jenis, susunan, label }: { jenis: Jenis; susunan: Rumah[]; label?: string }) {
  const satu = (r: Rumah, i: number) => (i ? r : undefined);
  const baris = [...susunan].map((r, i) => ({ r, i })).reverse();
  return (
    <div className="rj" data-jenis={jenis} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <div className="rj-matahari" />
      {jenis !== "desa" && <Pokok />}
      {jenis === "lari" && <Trek />}{jenis === "bola" && <Padang gol />}{jenis === "tara" && <Padang />}
      {jenis === "desa" && <svg className="rj-bukit" viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="M0 470C180 440 260 330 430 318C600 306 700 190 1000 96V600H0Z" className="rj-gelap" /><path d="M0 560C240 520 420 440 600 428C760 418 880 360 1000 330V600H0Z" className="rj-gelap2" /></svg>}
      {jenis === "wau" && <svg className="rj-bukit rj-rendah" viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="M0 200C220 90 420 60 600 66C780 72 900 130 1000 190V600H0Z" className="rj-gelap2" /></svg>}
      {baris.map(({ r, i }) => (
        <div key={i} className="rj-satu" style={{ "--i": i } as React.CSSProperties} data-i={i}>
          {jenis === "wau" ? <Wau rumah={satu(r, i)} /> : <Atlet jenis={jenis === "desa" ? (i % 2 ? "larianA" : "larianB") : jenis} rumah={satu(r, i)} />}
        </div>
      ))}
    </div>
  );
}
