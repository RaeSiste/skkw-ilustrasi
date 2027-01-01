# Laman Kejohanan Sukan Tahunan SKKW (versi ilustrasi)
Next.js, TypeScript, Tailwind, GSAP (ScrollTrigger) dan Lenis.

    npm install
    npm run dev      # http://localhost:3000

## Halaman
`/` utama, `/acara` senarai, `/acara/<slug>` lima acara, `/kedudukan` mata rumah, `/galeri` foto.

## Tukar kandungan
- `lib/data.ts`: nama, tahun, acara, mata dan galeri. **Semua mata sekarang ialah data contoh.** Jumlah rumah dikira sendiri daripada pecahan acara.
- `lib/mata.tsx`: satu sumber mata untuk semua halaman. Mata tidak pernah berubah dengan sendiri. Sambungkan pangkalan data di sini, kemudian buang `TAMBAH`, `selepas` dan butang "Tambah mata contoh".
- `public/galeri`: foto galeri dan halaman acara.
- `lib/atlet.ts`: rangka dan gaya atlet (sudut sendi). `components/Atlet.tsx` melukis atlet setiap rumah, `components/Babak.tsx` melukis babak setiap acara. Tiada fail gambar.
- `app/gaya.css`: warna, fon dan rangka. `app/gaya/<halaman>.css`: gaya setiap halaman.
- Panduan reka bentuk ada dalam `DESIGN.md`, maklumat produk dalam `PRODUCT.md`.
- Apabila data sebenar sudah masuk, buang `robots: { index: false }` dalam `app/layout.tsx`.

## Foto contoh (lesen Unsplash)
Joshua Earle, Todd Diemer, Bohdan Hyrovych, Keyur Tandel, Tomi Saputra, Jorge Alberto Vega Barrera, Shengpengpeng Cai. Gantikan dengan foto sekolah yang ada kebenaran.

## Pratonton satu fail
    npx vite build -c preview/vite.config.mts

## Fon
Gabarito dan Atkinson Hyperlegible Next (lesen SIL Open Font), disimpan dalam `app/fonts`.
