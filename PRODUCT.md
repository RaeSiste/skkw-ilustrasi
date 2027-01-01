# Product

<!-- impeccable:product-schema 1 -->

<!-- Disimpulkan daripada README.md, kod dan arahan pemilik; belum disahkan melalui temu bual. Inferred from README.md, the code and the owner's brief, not from an interview. -->

## Platform

web

## Users

Inferred: pupils, parents and teachers of Sekolah Kebangsaan Kota Warisan (SKKW), a Malay-language primary school. They mostly look on a phone, often outdoors at the field, and want one answer fast: which house is leading, and by how much.

## Product Purpose

Shows the house standings, the five events and the photos of Kejohanan Sukan Tahunan SKKW 2027. It succeeds when a visitor can read the standings in seconds and see which event produced the points.

## Operating Context

- Content is edited in `lib/data.ts`. All pages read points through `lib/mata.tsx`, where a real database will later be connected.
- House totals are always calculated from the event breakdown, never typed by hand.
- `preview/` builds the same components into a single file without Next.js.

## Capabilities and Constraints

- Routes: `/`, `/acara`, `/acara/<slug>` (five events), `/kedudukan`, `/galeri`.
- Houses: Merah, Biru, Kuning, Hijau. Events: Merentas Desa, Sukantara, Sukan Antara Rumah Sukan, Sukan Tradisional, Acara Balapan.
- Interface language is Malay.
- Scores, house names, event names and dates must not be changed or invented by design work. Dates, times and places are still "Akan diumumkan".
- No new packages without the owner's approval.

## Evidence on Hand

- All points are sample data and must be labelled as such wherever they appear.
- Seven sample photos in `public/galeri` (Unsplash licence, credited). They do not show pupils of the school.
- No real results, real photos, school crest or sponsor exist in the project. Do not fabricate them.

## Product Principles

1. The standings come first; everything else explains them.
2. Each house is recognisable by name as well as by colour.
3. Sample data never looks like a real result.
4. One source of points for every page.

## Accessibility & Inclusion

Reduced-motion support is required. Keyboard focus and colour contrast must be checked on every page (target: WCAG 2.2 AA).
