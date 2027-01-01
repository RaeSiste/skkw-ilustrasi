import { useSyncExternalStore } from "react";
/** Gantian laluan Next untuk pratonton satu fail: /galeri menjadi #/galeri. */
const sub = (cb: () => void) => { addEventListener("hashchange", cb); return () => removeEventListener("hashchange", cb); };
export const usePathname = () => useSyncExternalStore(sub, () => location.hash.startsWith("#/") ? location.hash.slice(1) : "/");
