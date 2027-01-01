import type { Metadata, Viewport } from "next";
import { LAMAN } from "@/lib/data";
import { PembekalMata } from "@/lib/mata";
import "./globals.css";

const nama = `${LAMAN.nama} ${LAMAN.singkatan} ${LAMAN.tahun}`;
/** robots: index false kerana semua mata masih data contoh. Buang apabila data sebenar sudah masuk. */
export const metadata: Metadata = { title: { default: nama, template: `%s | ${nama}` }, description: `Kedudukan rumah, acara dan foto ${LAMAN.nama}, ${LAMAN.sekolah}.`, robots: { index: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ms"><body><PembekalMata>{children}</PembekalMata></body></html>;
}
