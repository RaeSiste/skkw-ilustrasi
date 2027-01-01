import { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import "../app/globals.css";
import HalamanAcara from "@/components/HalamanAcara";
import HalamanGaleri from "@/components/HalamanGaleri";
import HalamanKedudukan from "@/components/HalamanKedudukan";
import SenaraiAcara from "@/components/SenaraiAcara";
import Utama from "@/components/Utama";
import { PembekalMata } from "@/lib/mata";
import { usePathname } from "./laluan";
function Halaman() {
  const l = usePathname();
  useLayoutEffect(() => { scrollTo({ top: 0, behavior: "instant" }); }, [l]);
  if (l.startsWith("/acara/")) return <HalamanAcara key={l} slug={l.slice(7)} />;
  return l === "/acara" ? <SenaraiAcara /> : l === "/kedudukan" ? <HalamanKedudukan /> : l === "/galeri" ? <HalamanGaleri /> : <Utama />;
}
createRoot(document.getElementById("root")!).render(<PembekalMata><Halaman /></PembekalMata>);
