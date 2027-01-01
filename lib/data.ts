/* ------------------------------------------------------------------
   Semua kandungan laman diubah di fail ini sahaja.
   SEMUA MATA DI BAWAH IALAH DATA CONTOH, bukan keputusan sebenar.
   Apabila ada pangkalan data, gantikan ACARA dengan data dari sana;
   bentuk datanya kekal sama, jadi halaman tidak perlu diubah.
------------------------------------------------------------------- */
export const LAMAN = { sekolah: "Sekolah Kebangsaan Kota Warisan", singkatan: "SKKW", nama: "Kejohanan Sukan Tahunan", tahun: "2027" };

export type Rumah = "merah" | "biru" | "kuning" | "hijau";
export const RUMAH: Rumah[] = ["merah", "biru", "kuning", "hijau"];
export const NAMA: Record<Rumah, string> = { merah: "Merah", biru: "Biru", kuning: "Kuning", hijau: "Hijau" };
/** Sama dengan pemboleh ubah --merah, --biru, --kuning dan --hijau dalam app/gaya.css. */
export const WARNA: Record<Rumah, string> = { merah: "#d61f3a", biru: "#1f5fe8", kuning: "#ffc61a", hijau: "#1fae5b" };
export const ATAS: Record<Rumah, string> = { merah: "#fff", biru: "#fff", kuning: "#111a36", hijau: "#111a36" };

export type Status = "Selesai" | "Sedang berlangsung" | "Akan datang";
export type Mata = Record<Rumah, number>;
export type Babak = "desa" | "tara" | "bola" | "wau" | "lari";
/** mata: null bermaksud belum dipertandingkan. */
export type Pecahan = { nama: string; mata: Mata | null };
export type Acara = { slug: string; nama: string; ringkas: string; keterangan: string; status: Status; babak: Babak; tarikh: string; masa: string; tempat: string; pecahan: Pecahan[] };

const m = (merah: number, biru: number, kuning: number, hijau: number): Mata => ({ merah, biru, kuning, hijau });

export const ACARA: Acara[] = [
  { slug: "merentas-desa", nama: "Merentas Desa", ringkas: "Larian jauh di luar trek. Setiap pelari yang menamatkan larian menyumbang mata.", status: "Selesai",
    keterangan: "Pelari setiap rumah bermula serentak dan mengikuti laluan di luar trek. Setiap pelari yang sampai ke garisan penamat menyumbang mata.",
    babak: "desa", tarikh: "Akan diumumkan", masa: "Akan diumumkan", tempat: "Akan diumumkan",
    pecahan: [{ nama: "Larian lelaki", mata: m(44, 48, 36, 42) }, { nama: "Larian perempuan", mata: m(40, 44, 35, 38) }] },
  { slug: "sukantara", nama: "Sukantara", ringkas: "Lari, lompat dan lontar. Capai tahap, kutip mata untuk rumah.", status: "Selesai",
    keterangan: "Setiap murid mencuba lari, lompat dan lontar. Mata dikira mengikut tahap yang dicapai, jadi setiap murid boleh membantu rumahnya.",
    babak: "tara", tarikh: "Akan diumumkan", masa: "Akan diumumkan", tempat: "Akan diumumkan",
    pecahan: [{ nama: "Lari", mata: m(36, 34, 25, 27) }, { nama: "Lompat", mata: m(35, 30, 27, 29) }, { nama: "Lontar", mata: m(31, 32, 26, 27) }] },
  { slug: "sukan-antara-rumah", nama: "Sukan Antara Rumah Sukan", ringkas: "Permainan berpasukan, rumah lawan rumah.", status: "Sedang berlangsung",
    keterangan: "Setiap rumah menghantar pasukan untuk berlawan dengan rumah lain. Keputusan setiap permainan ditambah pada jumlah mata rumah.",
    babak: "bola", tarikh: "Akan diumumkan", masa: "Akan diumumkan", tempat: "Akan diumumkan",
    pecahan: [{ nama: "Bola sepak", mata: m(24, 30, 24, 26) }, { nama: "Bola jaring", mata: m(28, 28, 24, 26) }, { nama: "Badminton", mata: m(0, 0, 0, 0) }] },
  { slug: "sukan-tradisional", nama: "Sukan Tradisional", ringkas: "Permainan warisan kembali ke gelanggang.", status: "Akan datang",
    keterangan: "Permainan yang biasa dimainkan oleh ibu bapa serta datuk dan nenek kita, kali ini untuk mengumpul mata rumah.",
    babak: "wau", tarikh: "Akan diumumkan", masa: "Akan diumumkan", tempat: "Akan diumumkan",
    pecahan: [{ nama: "Tarik tali", mata: null }, { nama: "Galah panjang", mata: null }, { nama: "Baling selipar", mata: null }] },
  { slug: "acara-balapan", nama: "Acara Balapan", ringkas: "Daripada pecut 100 meter hingga lari berganti-ganti.", status: "Akan datang",
    keterangan: "Kemuncak kejohanan di trek, bermula dengan acara pecut dan diakhiri dengan lari berganti-ganti.",
    babak: "lari", tarikh: "Akan diumumkan", masa: "Akan diumumkan", tempat: "Akan diumumkan",
    pecahan: [{ nama: "100 meter", mata: null }, { nama: "200 meter", mata: null }, { nama: "4 x 100 meter", mata: null }] },
];

/** Mata contoh yang masuk apabila butang "Tambah mata contoh" ditekan. Semuanya masuk ke Badminton. */
export const TAMBAH: { rumah: Rumah; mata: number }[] = [{ rumah: "merah", mata: 12 }, { rumah: "hijau", mata: 8 }, { rumah: "biru", mata: 10 }, { rumah: "kuning", mata: 9 }];

export type Foto = { f: string; acara: string; alt: string; oleh: string; w: number; h: number };
/** Foto contoh. Gantikan dengan foto sekolah yang ada kebenaran. */
export const GALERI: Foto[] = [
  { f: "lompat", acara: "sukantara", alt: "Siluet orang melompat berlatarkan langit senja", oleh: "Joshua Earle", w: 1000, h: 667 },
  { f: "balap", acara: "acara-balapan", alt: "Pelari memecut di trek dengan bayang panjang", oleh: "Jorge Alberto Vega Barrera", w: 1000, h: 1250 },
  { f: "lari", acara: "acara-balapan", alt: "Siluet pelari di tepi laut waktu senja", oleh: "Shengpengpeng Cai", w: 1000, h: 563 },
  { f: "desa", acara: "merentas-desa", alt: "Tiga pelari di lereng bukit waktu senja", oleh: "Todd Diemer", w: 1000, h: 670 },
  { f: "rumah", acara: "sukan-antara-rumah", alt: "Siluet pemain bola sepak di tepi pantai", oleh: "Keyur Tandel", w: 1000, h: 667 },
  { f: "tradisi", acara: "sukan-tradisional", alt: "Layang-layang berekor panjang, beberapa orang melihat dari pantai", oleh: "Tomi Saputra", w: 732, h: 1300 },
  { f: "tara", acara: "sukantara", alt: "Atlet bersedia melontar lembing", oleh: "Bohdan Hyrovych", w: 1000, h: 667 },
];
