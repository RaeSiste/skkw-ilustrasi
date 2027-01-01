# Laman Kejohanan Sukan Tahunan SKKW (versi ilustrasi)
Next.js, TypeScript, Tailwind, GSAP (ScrollTrigger) dan Lenis.

    npm install
    npm run dev      # http://localhost:3000

## Halaman
`/` utama, `/acara` senarai, `/acara/<slug>` lima acara, `/kedudukan` mata rumah, `/galeri` foto.

## Tukar kandungan
- `lib/data.ts`: nama, tahun, acara, mata dan galeri. **Semua mata sekarang ialah data contoh.** Jumlah rumah dikira sendiri daripada pecahan acara.
- `lib/mata.tsx`: satu sumber mata untuk semua halaman. Sambungkan pangkalan data di sini, kemudian buang kemas kini contoh dan butang "Cuba tambah mata".
- `public/galeri`: foto galeri dan halaman acara.
- `lib/ilustrasi.json` dan `components/Rajah.tsx`: semua ilustrasi (vektor). Atlet dilukis daripada foto oleh `render/lukis5.py`; wau dilukis terus dalam kod.
- Apabila data sebenar sudah masuk, buang `robots: { index: false }` dalam `app/layout.tsx`.

## Foto contoh (lesen Unsplash)
Joshua Earle, Todd Diemer, Bohdan Hyrovych, Keyur Tandel, Tomi Saputra, Jorge Alberto Vega Barrera, Shengpengpeng Cai. Gantikan dengan foto sekolah yang ada kebenaran.

## Pratonton satu fail
    npx vite build -c preview/vite.config.mts
