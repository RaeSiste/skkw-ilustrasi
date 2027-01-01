/* ------------------------------------------------------------------
   Rangka atlet: setiap atlet ialah sendi dan sudut, bukan gambar jejak.
   Sudut dalam darjah: 0 ke bawah, 90 ke hadapan (kanan), 180 ke atas.
   Tukar sudut untuk menukar gaya; bentuk badan kekal sama.
------------------------------------------------------------------- */
export type Gaya = {
  /** Condong badan dan kepala. */
  badan: number; kepala: number;
  /** [lengan atas, lengan bawah] untuk tangan dekat dan jauh. */
  tanganDekat: [number, number]; tanganJauh: [number, number];
  /** [peha, betis, tapak kaki] untuk kaki dekat dan jauh. */
  kakiDekat: [number, number, number]; kakiJauh: [number, number, number];
};
type Titik = [number, number];
export type Rangka = Record<
  "lenganJauh" | "tapakTanganJauh" | "bajuTanganJauh" | "kakiJauh" | "stokinJauh" | "kasutJauh" | "tapakJauh" | "seluarJauh"
  | "badan" | "seluar" | "kakiDekat" | "stokinDekat" | "kasutDekat" | "tapakDekat" | "seluarDekat" | "leher"
  | "lenganDekat" | "tapakTanganDekat" | "bajuTanganDekat" | "kepala" | "dada", string
> & { tangan: Titik; tanganJauh: Titik; bawah: number };

const P = Math.PI / 180, f = (n: number) => Math.round(n * 10) / 10;
const maju = ([x, y]: Titik, sudut: number, jarak: number): Titik => [x + Math.sin(sudut * P) * jarak, y + Math.cos(sudut * P) * jarak];
const antara = (a: Titik, b: Titik, t: number): Titik => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Anggota tirus: dua bulatan dengan garis singgung di kedua-dua sisi. */
function tirus([x1, y1]: Titik, r1: number, [x2, y2]: Titik, r2: number) {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1, a = Math.atan2(y2 - y1, x2 - x1), b = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / d)));
  const p = (x: number, y: number, r: number, s: number) => `${f(x + Math.cos(s) * r)} ${f(y + Math.sin(s) * r)}`;
  return `M${p(x1, y1, r1, a + b)}A${r1} ${r1} 0 1 1 ${p(x1, y1, r1, a - b)}L${p(x2, y2, r2, a - b)}A${r2} ${r2} 0 0 1 ${p(x2, y2, r2, a + b)}Z`;
}
const bulat = ([x, y]: Titik, r: number) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const BADAN = 47, PEHA = 39, BETIS = 38, LENGAN = 25, BAWAH = 23;

/** Kira bentuk semua bahagian daripada satu gaya. Pinggul di (0, 0). */
export function rangka(g: Gaya): Rangka {
  const naik = 180 - g.badan, bahu = maju([0, 0], naik, BADAN), leher = maju(bahu, naik - g.kepala * 0.4, 9), kepala = maju(leher, 180 - g.badan - g.kepala, 15);
  const sisi = (s: number, t: Titik, n: number): Titik => [t[0] + Math.cos(g.badan * P) * s * n, t[1] + Math.sin(g.badan * P) * s * n];
  const kaki = ([a, b, c]: [number, number, number], s: number) => {
    const pinggul: Titik = [s * 2.5, 0], lutut = maju(pinggul, a, PEHA), buku = maju(lutut, b, BETIS), tumit = maju(buku, c - 180, 4), hujung = maju(buku, c, 13);
    const bawah = (t: Titik, n: number) => maju(t, c - 90, n);
    return {
      kaki: tirus(antara(pinggul, lutut, 0.5), 9, lutut, 7.2) + tirus(lutut, 7.2, buku, 4.6), seluar: tirus(pinggul, 12.5, antara(pinggul, lutut, 0.62), 10.5),
      stokin: tirus(antara(lutut, buku, 0.72), 5.9, buku, 5.2), kasut: tirus(tumit, 6.4, hujung, 4.6), tapak: tirus(bawah(tumit, 5.2), 1.9, bawah(hujung, 3.6), 1.9),
      rendah: Math.max(bawah(tumit, 7)[1], bawah(hujung, 5.5)[1]),
    };
  };
  const lengan = ([a, b]: [number, number], s: number) => {
    const pangkal = sisi(s, antara(bahu, [0, 0], 0.1), 4), siku = maju(pangkal, a, LENGAN), tangan = maju(siku, b, BAWAH);
    return { lengan: tirus(pangkal, 6, siku, 5.2) + tirus(siku, 5.2, tangan, 3.9), tapak: bulat(maju(tangan, b, 2), 5), baju: tirus(pangkal, 8.2, antara(pangkal, siku, 0.68), 7.4), tangan: maju(tangan, b, 3) };
  };
  const kd = kaki(g.kakiDekat, -1), kj = kaki(g.kakiJauh, 1), td = lengan(g.tanganDekat, -1), tj = lengan(g.tanganJauh, 1);
  const dada = antara(bahu, [0, 0], 0.5), pinggang = antara(bahu, [0, 0], 0.86);
  return {
    lenganJauh: tj.lengan, tapakTanganJauh: tj.tapak, bajuTanganJauh: tj.baju, kakiJauh: kj.kaki, stokinJauh: kj.stokin, kasutJauh: kj.kasut, tapakJauh: kj.tapak, seluarJauh: kj.seluar,
    badan: tirus(antara(bahu, [0, 0], 0.12), 13.5, pinggang, 12), seluar: tirus(antara(bahu, [0, 0], 0.94), 12.2, [0, 1], 12.8),
    kakiDekat: kd.kaki, stokinDekat: kd.stokin, kasutDekat: kd.kasut, tapakDekat: kd.tapak, seluarDekat: kd.seluar, leher: tirus(bahu, 6.4, leher, 5.6),
    lenganDekat: td.lengan, tapakTanganDekat: td.tapak, bajuTanganDekat: td.baju,
    kepala: `translate(${f(kepala[0])} ${f(kepala[1])}) rotate(${f(g.badan + g.kepala)})`, dada: `translate(${f(dada[0])} ${f(dada[1])}) rotate(${f(g.badan)})`,
    tangan: td.tangan, tanganJauh: tj.tangan, bawah: Math.max(kd.rendah, kj.rendah),
  };
}

/** Satu titik dalam kitaran lari. fasa 0 hingga 1: kaki dekat paling hadapan pada 0. */
export function lari(fasa: number): Gaya {
  const kaki = (p: number): [number, number, number] => {
    const t = p * 360 * P, peha = 16 + 44 * Math.cos(t), lipat = 12 + 100 * ((1 + Math.cos(t - 290 * P)) / 2) ** 1.7, betis = peha - lipat;
    return [peha, betis, betis + 92 - Math.min(38, lipat * 0.35)];
  };
  const tangan = (p: number): [number, number] => { const a = -12 + 48 * Math.cos(p * 360 * P); return [a, a + 88 + 14 * Math.cos(p * 360 * P)]; };
  return { badan: 11, kepala: -7, kakiDekat: kaki(fasa), kakiJauh: kaki(fasa + 0.5), tanganDekat: tangan(fasa + 0.5), tanganJauh: tangan(fasa) };
}
/** Badan naik sedikit dua kali bagi setiap kitaran. */
export const lantun = (fasa: number) => -3.5 * (1 + Math.cos(fasa * 720 * P - 0.6));

export const GAYA = {
  lompatJauh: { badan: 20, kepala: -12, tanganDekat: [96, 112], tanganJauh: [132, 146], kakiDekat: [78, 52, 138], kakiJauh: [58, 24, 112] },
  lontar: { badan: -16, kepala: 12, tanganDekat: [-108, -172], tanganJauh: [98, 112], kakiDekat: [-22, -40, 48], kakiJauh: [44, 20, 104] },
  sepak: { badan: -10, kepala: 16, tanganDekat: [-58, -20], tanganJauh: [72, 104], kakiDekat: [56, 42, 126], kakiJauh: [-4, -12, 90] },
  jaring: { badan: 3, kepala: -14, tanganDekat: [112, 158], tanganJauh: [126, 166], kakiDekat: [-6, -14, 62], kakiJauh: [14, -2, 78] },
  smesy: { badan: -12, kepala: -10, tanganDekat: [-122, -178], tanganJauh: [122, 140], kakiDekat: [-26, -72, 10], kakiJauh: [34, -14, 70] },
  penjaga: { badan: 18, kepala: -14, tanganDekat: [62, 96], tanganJauh: [84, 112], kakiDekat: [22, -24, 90], kakiJauh: [58, 4, 90] },
  tarik: { badan: -34, kepala: 20, tanganDekat: [58, 84], tanganJauh: [82, 92], kakiDekat: [38, 18, 104], kakiJauh: [70, 30, 112] },
  sorak: { badan: 0, kepala: -6, tanganDekat: [-124, -164], tanganJauh: [128, 166], kakiDekat: [-9, -7, 86], kakiJauh: [11, 7, 92] },
  tepuk: { badan: 2, kepala: 2, tanganDekat: [34, 112], tanganJauh: [48, 118], kakiDekat: [-5, -5, 90], kakiJauh: [7, 3, 90] },
  cekak: { badan: 0, kepala: 4, tanganDekat: [-42, 46], tanganJauh: [34, -40], kakiDekat: [-8, -6, 88], kakiJauh: [9, 6, 90] },
  lambai: { badan: -2, kepala: 0, tanganDekat: [-20, -6], tanganJauh: [138, 176], kakiDekat: [-6, -4, 88], kakiJauh: [8, 5, 90] },
} satisfies Record<string, Gaya>;
export type NamaGaya = keyof typeof GAYA;
