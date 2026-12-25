const MAX_BYTES = 150_000;
const MAX_EDGE = 1080;

export async function compressPhoto(
    originalEdge: number,
    encode: (edge: number, quality: number) => Promise<ArrayBuffer>,
): Promise<ArrayBuffer> {
    let edge = Math.min(originalEdge, MAX_EDGE);
    let quality = 0.82;
    // Keep receipt text at full resolution if a modest quality change is enough.
    while (true) {
        const jpeg = await encode(edge, quality);
        if (!jpeg.byteLength) throw new Error('Empty JPEG');
        if (jpeg.byteLength <= MAX_BYTES) return jpeg;
        if (quality === 0.82) {
            quality = 0.68;
            continue;
        }
        if (edge <= 320) throw new Error('Could not compress transaction photo');
        const scale = Math.sqrt(MAX_BYTES / jpeg.byteLength);
        edge = Math.max(320, Math.floor(edge * Math.min(0.85, scale)));
    }
}
