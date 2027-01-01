"use client";
import { useRef } from "react";
import { type Babak as Jenis, type Rumah } from "@/lib/data";
import { GAYA, lantun, lari, rangka, type NamaGaya, type Rangka } from "@/lib/atlet";
import { gsap, kurangGerak, useGSAP, useReduced } from "@/lib/motion";
import { Badan, larikan, TINGGI_LARI } from "./Atlet";

/** Babak dilukis pada kanvas 1200 x 560. Telefon hanya nampak bahagian tengah (x 240 hingga 960), jadi semua atlet berada di situ. */
const L = 1200, T = 560;

type Letak = { rumah: Rumah; gaya?: NamaGaya | "lari"; fasa?: number; x: number; y: number; s?: number; balik?: boolean; putar?: number; kelas?: string; children?: (r: Rangka) => React.ReactNode };
function Orang({ rumah, gaya = "lari", fasa = 0, x, y, s = 1.6, balik = false, putar = 0, kelas = "", children }: Letak) {
  const larian = gaya === "lari", g = larian ? lari(fasa) : GAYA[gaya], r = rangka(g), dasar = larian ? -TINGGI_LARI : -r.bawah;
  return (
    <g transform={`translate(${x} ${y}) rotate(${putar}) scale(${balik ? -s : s} ${s})`}>
      <g className={`bk-orang ${larian ? "bk-lari" : ""} ${kelas}`}>
        <g data-fasa={larian ? fasa : undefined} data-dasar={dasar} transform={`translate(0 ${dasar + (larian ? lantun(fasa) : 0)})`}><Badan rumah={rumah} gaya={g} balik={balik} />{children?.(r)}</g>
      </g>
    </g>
  );
}

const Pokok = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="bk-pokok"><path d="M-5 0L-3 -60H3L5 0Z" /><path d="M0 -150C26 -152 42 -134 40 -116C58 -108 58 -78 38 -70C30 -52 -30 -52 -38 -70C-58 -78 -58 -108 -40 -116C-42 -134 -26 -152 0 -150Z" /></g>
);
const Barisan = ({ y }: { y: number }) => <path className="bk-jauh" d={`M0 ${y}V${y - 46}C60 ${y - 82} 130 ${y - 70} 170 ${y - 44}C210 ${y - 92} 310 ${y - 96} 350 ${y - 52}C400 ${y - 80} 470 ${y - 72} 500 ${y - 42}C560 ${y - 88} 660 ${y - 90} 700 ${y - 50}C750 ${y - 82} 830 ${y - 76} 860 ${y - 44}C920 ${y - 92} 1020 ${y - 90} 1050 ${y - 50}C1100 ${y - 78} 1160 ${y - 74} 1200 ${y - 48}V${y}Z`} />;
const Bola = ({ r }: { r: number }) => <g transform={`scale(${r / 82})`}><circle r="82" className="bk-putih" stroke="var(--ink)" strokeWidth="10" /><path d="M0 -28L27 -9L17 23H-17L-27 -9ZM0 -28V-76M27 -9L72 -24M17 23L44 62M-17 23L-44 62M-27 -9L-72 -24" fill="var(--ink)" stroke="var(--ink)" strokeWidth="8" /></g>;
/** Wau bulan, dilihat jauh di langit. */
const Wau = () => (
  <g className="bk-wau">
    <path d="M84 214C34 300 84 424 200 424C316 424 366 300 316 214C322 292 276 344 200 344C124 344 78 292 84 214Z" /><path d="M200 20C226 90 244 200 236 262C232 306 216 344 200 372C184 344 168 306 164 262C156 200 174 90 200 20Z" /><path d="M200 62C268 42 340 62 394 92C360 150 290 196 200 196C110 196 40 150 6 92C60 62 132 42 200 62Z" />
    <path className="bk-putih" d="M200 76C214 96 214 112 200 128C186 112 186 96 200 76ZM200 182C214 166 214 150 200 134C186 150 186 166 200 182ZM200 214C216 238 216 262 200 288C184 262 184 238 200 214Z" />
    {[1, -1].map((k) => <path key={k} className="bk-putih" transform={`translate(200 0) scale(${k} 1)`} d="M8 131C22 112 42 106 62 112C52 132 30 140 8 131ZM36 92C62 70 98 68 124 82C100 84 88 104 64 102C52 100 44 98 36 92ZM78 116C104 96 136 92 166 96C142 110 132 132 104 134C92 132 84 126 78 116ZM26 364C60 360 92 340 112 306C112 350 76 388 32 398C44 386 40 374 26 364Z" />)}
  </g>
);

/** Ketinggian laluan bukit pada x; pelari diletakkan tepat di atasnya. */
const bukit = (x: number) => { const t = Math.min(1, Math.max(0, (x - 120) / 960)); return 516 - 132 * t * t * (3 - 2 * t); };
const LALUAN = Array.from({ length: 41 }, (_, i) => `${i * 30} ${bukit(i * 30).toFixed(1)}`).join("L");
const condong = (x: number) => (Math.atan2(bukit(x + 20) - bukit(x - 20), 40) * 180) / Math.PI;

function Isi({ jenis, s }: { jenis: Jenis; s: Rumah[] }) {
  if (jenis === "desa") return (
    <>
      <path className="bk-jauh" d="M0 420C180 352 300 372 460 336C640 296 800 270 1200 226V560H0Z" />
      {[[110, 1.15], [226, 0.8], [1060, 1.1], [1150, 0.8]].map(([x, k]) => <Pokok key={x} x={x} y={bukit(x) + 4} s={k} />)}
      <path className="bk-tanah" d={`M${LALUAN}V${T}H0Z`} /><path className="bk-garis" strokeWidth="5" strokeDasharray="26 22" d="M0 552C280 548 430 510 600 486C800 458 960 436 1200 432" />
      {[3, 2, 1, 0].map((i) => { const x = 880 - i * 178; return <Orang key={i} rumah={s[i]} fasa={[0.94, 0.56, 0.06, 0.44][i]} x={x} y={bukit(x) + 3} s={1.28} putar={condong(x) * 0.5} />; })}
    </>
  );
  if (jenis === "tara") return (
    <>
      <Barisan y={336} /><path className="bk-tanah" d="M0 330H1200V560H0Z" />
      <path className="bk-garis" strokeWidth="4" d="M0 352H1200M0 402H1200" />
      <path className="bk-pasir" d="M250 560L296 478H640L612 560Z" />
      <Orang rumah={s[3]} fasa={0.44} x={610} y={392} s={1.1} /><Orang rumah={s[2]} fasa={0.94} x={745} y={392} s={1.1} />
      <ellipse className="bk-bayang" cx="440" cy="520" rx="70" ry="9" />
      <Orang rumah={s[0]} gaya="lompatJauh" x={430} y={468} s={1.62} kelas="bk-lompat" />
      <path className="bk-garis" strokeWidth="5" d="M730 552L1040 528" />
      <Orang rumah={s[1]} gaya="lontar" x={840} y={536} s={1.62}>{(r) => <circle className="bk-bola" cx={r.tangan[0] - 2} cy={r.tangan[1] - 9} r="10" fill="#fff" stroke="var(--ink)" strokeWidth="2.4" />}</Orang>
    </>
  );
  if (jenis === "bola") return (
    <>
      <Barisan y={336} /><path className="bk-tanah" d="M0 330H1200V560H0Z" /><path className="bk-garis" strokeWidth="5" d="M0 372H1200M600 372L560 560" />
      <g className="bk-tiang"><path d="M757 500V182" strokeWidth="8" /><path d="M757 196H716" strokeWidth="6" /><ellipse cx="694" cy="196" rx="25" ry="6.5" strokeWidth="5" /><path d="M671 199L680 238H708L717 199M686 202L698 238M702 202L690 238" strokeWidth="2" /></g>
      <Orang rumah={s[3]} gaya="jaring" x={622} y={470} s={1.34} />
      <g transform="translate(672 226)"><g className="bk-bola2"><Bola r={15} /></g></g>
      <Orang rumah={s[1]} gaya="penjaga" x={540} y={508} s={1.42} balik />
      <Orang rumah={s[2]} gaya="smesy" x={856} y={512} s={1.42}>{(r) => <g transform={`translate(${r.tangan[0]} ${r.tangan[1]}) rotate(24)`} fill="none" stroke="var(--ink)"><path d="M0 4V-26" strokeWidth="3" /><ellipse cy="-43" rx="12" ry="17" strokeWidth="2.6" fill="#ffffff99" /><path d="M-5 -58V-28M5 -58V-28M-11 -48H11M-11 -38H11" strokeWidth="0.8" /></g>}</Orang>
      <g transform="translate(892 196) rotate(28)"><path className="bk-putih" stroke="var(--ink)" strokeWidth="2" d="M-5 0L-11 -22H11L5 0Z" /><circle r="6.5" fill="var(--ink)" /></g>
      <Orang rumah={s[0]} gaya="sepak" x={350} y={532} s={1.62} /><g transform="translate(466 508)"><g className="bk-bola2"><Bola r={22} /></g></g>
    </>
  );
  if (jenis === "wau") {
    const r = rangka(GAYA.tarik), k = 1.42, tanah = 520, ty = tanah + (r.tangan[1] - r.bawah) * k;
    return (
      <>
        <g transform="translate(600 236) rotate(12) scale(.36) translate(-200 -220)"><Wau /></g><path className="bk-garis" strokeWidth="2" d="M586 304Q572 340 556 372" opacity=".8" />
        <Barisan y={396} /><path className="bk-tanah" d="M0 390H1200V560H0Z" /><path className="bk-garis" strokeWidth="6" d="M600 398V560" />
        <g className="bk-tarik">
          <Orang rumah={s[2]} gaya="tarik" x={344} y={tanah} s={k} /><Orang rumah={s[3]} gaya="tarik" x={856} y={tanah} s={k} balik />
          <path className="bk-tali" d={`M262 ${ty + 24}Q296 ${ty} 350 ${ty}H850Q904 ${ty} 938 ${ty + 24}`} /><path d={`M592 ${ty - 6}H608V${ty + 34}L600 ${ty + 26}L592 ${ty + 34}Z`} fill="var(--ink)" />
          <Orang rumah={s[0]} gaya="tarik" x={458} y={tanah + 14} s={k} /><Orang rumah={s[1]} gaya="tarik" x={742} y={tanah + 14} s={k} balik />
        </g>
      </>
    );
  }
  return (
    <>
      <Barisan y={326} /><path className="bk-tanah" d="M0 320H1200V560H0Z" />
      {[336, 366, 404, 452, 512].map((y, i) => <path key={y} className="bk-garis" strokeWidth={2.5 + i} d={`M0 ${y}H1200`} />)}
      {[3, 2, 1, 0].map((i) => <Orang key={i} rumah={s[i]} fasa={[0.94, 0.44, 0.06, 0.56][i]} x={866 - i * 172} y={[538, 484, 430, 388][i]} s={[1.72, 1.5, 1.32, 1.18][i]}>{(r) => i === 0 && <path d={`M${r.tangan[0] - 9} ${r.tangan[1] + 4}L${r.tangan[0] + 11} ${r.tangan[1] - 7}`} stroke="#fff" strokeWidth="5" strokeLinecap="round" className="bk-baton" />}</Orang>)}
    </>
  );
}

/** Babak setiap acara. Rumah yang mendahului sentiasa berada paling hadapan. Bergerak sekali apabila mula kelihatan. */
export default function Babak({ jenis, susunan, label, className = "" }: { jenis: Jenis; susunan: Rumah[]; label?: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null), reduced = useReduced();
  useGSAP(() => {
    if (reduced || kurangGerak()) return;
    const scrollTrigger = { trigger: ref.current, start: "top 78%", once: true }, tl = gsap.timeline({ scrollTrigger }), q = gsap.utils.selector(ref);
    q(".bk-lari").forEach((el, i) => { tl.from(el, { x: -70, duration: 1.7, ease: "power2.out" }, i * 0.05).add(larikan(el.querySelector("[data-fasa]")!, { kitaran: 2, duration: 1.7 }), i * 0.05); });
    if (jenis === "tara") tl.from(".bk-lompat", { x: -64, duration: 1, ease: "power1.out" }, 0).from(".bk-lompat", { y: 34, duration: 1, ease: "power3.out" }, 0);
    if (jenis === "bola") tl.from(".bk-bola2", { x: -16, y: 12, rotation: -120, transformOrigin: "50% 50%", duration: 1, ease: "power3.out" }, 0);
    if (jenis === "wau") tl.fromTo(".bk-tarik", { x: 16 }, { keyframes: { x: [16, -12, 9, 0] }, duration: 2.2, ease: "sine.inOut" }, 0).from(".bk-wau", { y: 46, rotation: -5, transformOrigin: "50% 50%", duration: 2.2, ease: "power2.out" }, 0);
  }, { scope: ref, dependencies: [reduced, jenis], revertOnUpdate: true });
  return (
    <svg ref={ref} className={`bk ${className}`} viewBox={`0 0 ${L} ${T}`} preserveAspectRatio="xMidYMax slice" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Isi jenis={jenis} s={susunan} />
    </svg>
  );
}
