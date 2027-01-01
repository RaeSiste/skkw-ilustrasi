"use client";
import { useRef } from "react";
import Link from "next/link";
import { LAMAN } from "@/lib/data";
import { useMata } from "@/lib/mata";
import { gsap, useGSAP, useReduced } from "@/lib/motion";
import Laman from "./Laman";
import Papan from "./Papan";
import Babak, { Atlet, Pokok, Trek } from "./Rajah";
import { Tanda } from "./SenaraiAcara";

/** Serpihan pasir: [sudut, jarak, saiz, pusingan], tetap supaya skrol boleh diundur. */
const PASIR = Array.from({ length: 30 }, (_, i) => { const h = (n: number) => { const v = Math.sin((i + 1) * n) * 9973; return v - Math.floor(v); }; return [-160 + h(12.9) * 140, 90 + h(78.2) * 330, 7 + h(37.7) * 22, h(4.1) * 360]; });

/** Halaman utama: empat rumah melompat ikut kedudukan, mendarat di pasir, kemudian lima acara. */
export default function Utama() {
  const reduced = useReduced(), { acara, susunan, depan } = useMata(), root = useRef<HTMLDivElement>(null), rumah = susunan.map((h) => h.rumah);
  useGSAP(() => {
    if (reduced || window.scrollY > 40) return;
    gsap.from(".ut-lompat .rj-atlet", { xPercent: -130, yPercent: 46, rotation: -16, duration: 0.95, ease: "power3.out", stagger: { each: 0.09, from: "end" } });
  }, { scope: root, dependencies: [reduced] });
  useGSAP(() => {
    if (reduced) return;
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".bb-lilit", start: "top top", end: "bottom bottom", scrub: true } });
    tl.to(".bb-tajuk", { yPercent: -70, autoAlpha: 0, duration: 0.14, ease: "power1.in" }, 0.01)
      .to(".bb-papan", { yPercent: 125, duration: 0.14, ease: "power2.in" }, 0.02)
      .to(".ut-matahari", { x: "-14vw", y: "-4svh", duration: 0.48 }, 0)
      .to(".ut-pokok", { xPercent: -7, duration: 0.48 }, 0)
      .to(".ut-trek", { xPercent: -16, duration: 0.48 }, 0)
      .to(".ut-pasir", { y: "-16svh", duration: 0.26, ease: "power1.out" }, 0.06);
    gsap.utils.toArray<HTMLElement>(".ut-lompat").forEach((el) => {
      const i = Number(el.dataset.i), a = 0.03 + i * 0.022;
      tl.to(el, { x: `${9 - i * 3}vw`, duration: 0.36 }, a).to(el, { y: "-9svh", rotation: -5, duration: 0.14, ease: "power2.out" }, a).to(el, { y: "82svh", rotation: 24, duration: 0.24, ease: "power2.in" }, a + 0.14);
    });
    tl.fromTo(".ut-percik g", { scale: 0.01, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.14, ease: "power3.out" }, 0.33)
      .to(".ut-percik", { autoAlpha: 1, duration: 0.01 }, 0.33)
      .to(".ut-percik", { y: "30svh", autoAlpha: 0, duration: 0.1, ease: "power2.in" }, 0.46)
      .to(".ut-pasir", { y: "-118svh", duration: 0.16, ease: "power2.inOut" }, 0.45)
      .to({}, { duration: 0.39 }, 0.61);
    // Dalam setiap acara, tiga rumah di belakang mengejar masuk semasa babaknya naik.
    gsap.utils.toArray<HTMLElement>(".ut-acara li").forEach((li) => {
      gsap.from(li.querySelectorAll(".rj-atlet"), { xPercent: (i) => -50 - 22 * (3 - i), ease: "none", scrollTrigger: { trigger: li, start: "top 85%", end: "top top", scrub: true } });
    });
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });
  return (
    <Laman className="ut" jalur={false}>
      <div ref={root}>
        <section className="bb-lilit" aria-label="Kedudukan rumah sukan">
          <div className="bb-pentas">
            <div className="ut-matahari" aria-hidden="true" />
            <Pokok className="ut-pokok" /><Trek className="ut-trek" />
            <div role="img" aria-label={`Ilustrasi atlet rumah ${depan.nama} melompat di depan tiga rumah lain`}>
              {[3, 2, 1, 0].map((i) => <div key={i} className="ut-lompat" data-i={i} style={{ "--i": i } as React.CSSProperties}><Atlet jenis="lompat" rumah={i ? rumah[i] : undefined} /></div>)}
            </div>
            <svg className="ut-percik" viewBox="-450 -450 900 460" aria-hidden="true"><g>
              {PASIR.map(([a, d, s, r], i) => { const q = (a * Math.PI) / 180; return <path key={i} d={`M0 ${-s}L${s * 0.8} ${s * 0.6}L${-s * 0.7} ${s * 0.5}Z`} transform={`translate(${Math.round(Math.cos(q) * d)} ${Math.round(Math.sin(q) * d)}) rotate(${Math.round(r)})`} fill={i % 3 ? "#f2c879" : "#fff"} />; })}
            </g></svg>
            <div className="ut-pasir" aria-hidden="true"><svg viewBox="0 0 1600 90" preserveAspectRatio="none"><path d="M0 90V44C150 10 260 62 430 40C600 18 700 58 880 34C1060 12 1180 56 1340 32C1460 16 1540 34 1600 26V90Z" /></svg></div>
            <div className="bb-tajuk"><h1>{LAMAN.nama}</h1><p>{LAMAN.sekolah}, {LAMAN.tahun}</p></div>
            <Papan />
          </div>
        </section>
        <section className="ut-acara" aria-label="Lima acara">
          <h2>Lima acara untuk kutip mata</h2>
          <ol>
            {acara.map((a) => (
              <li key={a.slug}>
                <Babak jenis={a.babak} susunan={rumah} />
                <div className="ut-teks"><Tanda status={a.status} /><h3><Link href={`/acara/${a.slug}`}>{a.nama}</Link></h3><p>{a.ringkas}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <nav className="ut-lanjut" aria-label="Halaman seterusnya"><Link href="/kedudukan">Lihat kedudukan penuh</Link><Link href="/galeri">Buka galeri foto</Link></nav>
      </div>
    </Laman>
  );
}
