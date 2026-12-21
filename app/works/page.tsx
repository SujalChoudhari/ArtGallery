import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import ArtworkCard from "@/components/ArtworkCard";
import WhatsAppInquireButton from "@/components/WhatsAppInquireButton";
import { chronologicalArtPieces } from "@/lib/drawings";
import { getImageAsset } from "@/lib/image-assets";
import { SITE_NAME } from "@/lib/site-brand";

const works = chronologicalArtPieces.filter((piece) => piece.status === "available" || piece.status === "reserved");
const heroPiece = works[0] ?? chronologicalArtPieces[0];
const heroImage = getImageAsset(heroPiece.image);

export const metadata: Metadata = {
    title: "Works",
    description: "Original paintings, drawings, and studio sketches by Sujal Choudhari.",
    alternates: { canonical: "/works" },
    openGraph: {
        siteName: SITE_NAME,
        title: `Works | ${SITE_NAME}`,
        description: "Original paintings, drawings, and studio sketches by Sujal Choudhari.",
        url: "/works",
        images: [{ url: heroImage.detail.path, alt: "Artwork by Sujal Choudhari" }],
    },
    twitter: {
        card: "summary_large_image",
        title: `Works | ${SITE_NAME}`,
        description: "Original paintings, drawings, and studio sketches by Sujal Choudhari.",
        images: [heroImage.detail.path],
    },
};

export default function WorksPage() {
    return (
        <div className="min-h-screen overflow-x-clip bg-background text-foreground" data-mobile-shell="phone-first">
            <SiteHeader />
            <main className="gallery-frame pb-12 pt-5 sm:pb-20 sm:pt-12">
                <div className="max-w-3xl border-b border-foreground/15 pb-4 sm:pb-10">
                    <h1 className="text-4xl leading-[0.98] sm:text-7xl">Works</h1>
                </div>

                <section className="mt-6 sm:mt-10" aria-labelledby="works-catalog-title">
                    <h2 id="works-catalog-title" className="sr-only">Works</h2>
                    <ul className="gallery-work-grid grid gap-4 lg:grid-cols-3">
                        {works.map((piece, index) => (
                            <li key={piece.id} className="grid min-w-0 grid-rows-[1fr_auto]">
                                <ArtworkCard piece={piece} priority={index < 3} />
                                <div className="flex min-h-11 justify-end">
                                    {piece.status === "available" && <WhatsAppInquireButton piece={piece} />}
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            <footer className="gallery-frame border-t border-border py-6">
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 font-sans text-xs text-foreground/50 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="underline underline-offset-4 transition-colors hover:text-foreground">Back home</Link>
                        <Link href="/archive" className="underline underline-offset-4 transition-colors hover:text-foreground">Archive</Link>
                    </div>
                    <span>© Sujal Choudhari</span>
                </div>
            </footer>
        </div>
    );
}
