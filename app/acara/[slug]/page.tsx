import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HalamanAcara from "@/components/HalamanAcara";
import { ACARA } from "@/lib/data";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => ACARA.map((a) => ({ slug: a.slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; return { title: ACARA.find((a) => a.slug === slug)?.nama }; }
export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!ACARA.some((a) => a.slug === slug)) notFound();
  return <HalamanAcara key={slug} slug={slug} />;
}
