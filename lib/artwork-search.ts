import type { ArtPiece } from "./drawings";
import { artworkTags } from "./artwork-tags";

const MEDIUM_PATTERNS = [
    ["Acrylic", /\bacrylic\b/],
    ["Watercolor", /\bwatercolou?r\b/],
    ["Oil", /\boil(?: paint(?:ing)?)?\b/],
    ["Gouache", /\bgouache\b/],
    ["Ink", /\b(?:ink|pen|ballpoint|fineliner)\b/],
    ["Colored pencil", /\bcolou?red pencils?\b/],
    ["Pencil", /\b(?:graphite|pencils?)\b/],
    ["Charcoal", /\bcharcoal\b/],
    ["Pastel", /\bpastels?\b/],
    ["Spray paint", /\bspray paint\b/],
] as const;

/** Use only the catalogue's medium field. Subject, color and surface are not media. */
export function artworkMedium(piece: Pick<ArtPiece, "medium">): string | null {
    const value = piece.medium?.trim().toLowerCase() ?? "";
    if (/\bmixed media\b/.test(value)) return "Mixed media";
    const matches = MEDIUM_PATTERNS.filter(([label, pattern]) =>
        pattern.test(label === "Pencil" ? value.replace(/\bcolou?red pencils?\b/g, "") : value)
    );
    if (matches.length > 1) return "Mixed media";
    return matches[0]?.[0] ?? null;
}

export function artworkSurface(piece: Pick<ArtPiece, "medium">) {
    return piece.medium?.match(/\s+on\s+(.+)$/i)?.[1]?.trim() || null;
}

export function artworkMediumOptions(pieces: readonly ArtPiece[]) {
    return Array.from(new Set(pieces.map(artworkMedium).filter((medium): medium is string => medium !== null)))
        .sort((a, b) => a.localeCompare(b));
}

function tokens(text: string) {
    return (text.normalize("NFKC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).map(word => {
        if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
        if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
        return word;
    });
}

export function matchesArtworkSearch(piece: ArtPiece, query: string) {
    if (!query.trim()) return true;
    const idMatch = query.trim().match(/^(?:no\.?\s*|#\s*)?(\d+)$/i);
    if (idMatch) return piece.id === Number(idMatch[1]);
    const terms = tokens(query);
    const words = tokens([
        piece.title, piece.alt, piece.thoughts, piece.medium, artworkMedium(piece),
        ...(artworkTags[piece.id] ?? []),
    ].filter(Boolean).join(" "));
    return terms.length > 0 && terms.every(term => words.some(word => word.startsWith(term)));
}
