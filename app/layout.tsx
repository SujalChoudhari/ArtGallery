import type React from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import clsx from "clsx";
import "./globals.css";
import { chronologicalArtPieces } from "@/lib/drawings";
import { getImageAsset } from "@/lib/image-assets";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site-brand";

const playfair = localFont({
    src: "./fonts/playfair-display-latin.woff2",
    weight: "400 900",
    display: "swap",
    variable: "--font-serif",
});

const dancingScript = localFont({
    src: "./fonts/dancing-script-latin.woff2",
    weight: "400 700",
    display: "swap",
    variable: "--font-dancing-script",
});

const lexend = localFont({
    src: "./fonts/lexend-latin.woff2",
    weight: "300 700",
    display: "swap",
    variable: "--font-gallery-fallback",
});

const socialPiece = chronologicalArtPieces[0];
const ROOT_SOCIAL_IMAGE = getImageAsset(socialPiece.image).detail.path;

export const metadata: Metadata = {
    metadataBase: new URL("https://art.sujal.xyz"),
    title: {
        default: SITE_NAME,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: ["Sujal Choudhari", SITE_NAME, "original paintings for sale", "original drawings", "watercolor", "India"],
    authors: [{ name: "Sujal Choudhari", url: "https://sujal.xyz/" }],
    creator: "Sujal Choudhari",
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: "https://art.sujal.xyz/",
        siteName: SITE_NAME,
        title: SITE_NAME,
        description: SITE_DESCRIPTION,
        images: [{ url: ROOT_SOCIAL_IMAGE, alt: socialPiece.alt ?? socialPiece.title }],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_NAME,
        description: SITE_DESCRIPTION,
        images: [ROOT_SOCIAL_IMAGE],
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={clsx(playfair.variable, dancingScript.variable, lexend.variable)}>
            <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
