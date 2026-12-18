"""Make the web pictures for Liz Miranda's paintings.

Deterministic only: crop, resize, light sharpening. No generative or AI edits.

For each painting in paintings.json (next to this script):
  1. Crop to the painting's exact physical ratio. When "edges" lists how deep
     the dark table, shadow or panel edge reaches in from each side (measured
     at 5 evenly spaced spots, in source pixels), take the largest rectangle
     of that ratio that stays inside them, plus a 3 px margin, so no dark
     border is left. Otherwise trim the long side, centered. Round paintings
     keep their circle, pulled in by "shrink" pixels to drop a dark rim.
     "w_in", "h_in" and "edges" describe the photo as taken; "rotate"
     (90, -90 or 180 degrees, 90 being counterclockwise) then turns the
     cropped picture to how the painting hangs.
  2. Resize to 480, 800, 1200, 1600 and 2400 px wide, skipping any width
     larger than the source (never upscales), plus the source width itself
     when it is more than 10% wider than the largest of those.
  3. Light luminance-only unsharp mask at each final size
     (radius 0.25, amount 40%, threshold 3).
  4. Save AVIF, WebP (q80) and JPEG (round paintings get a PNG at 480 and 800 instead, since
     they need transparency), all sRGB with the ICC profile embedded, plus XMP
     title, description, creator and rights.

Usage:
  python3 tools/make-web-images.py SOURCE_DIR OUTPUT_DIR
"""
import io
import json
import os
import sys

import numpy as np
from PIL import Image, ImageCms, ImageFilter, PngImagePlugin

ARTIST = "Liz Miranda"
WIDTHS = [480, 800, 1200, 1600, 2400]
SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()


def slug(text):
    out = "".join(c.lower() if c.isalnum() else "-" for c in text)
    while "--" in out:
        out = out.replace("--", "-")
    return out.strip("-")


def crop_to_ratio(im, w_in, h_in):
    w, h = im.size
    ratio = w_in / h_in
    if w / h > ratio:
        nw = round(h * ratio)
        x0 = (w - nw) // 2
        return im.crop((x0, 0, x0 + nw, h))
    nh = round(w / ratio)
    y0 = (h - nh) // 2
    return im.crop((0, y0, w, y0 + nh))


EDGE_MARGIN = 3
SEG = 110  # length of each measured stretch along an edge


def depth_profile(spots, n):
    """Depth of the border at every pixel along an edge of length n."""
    starts = [0, (n - SEG) // 4, (n - SEG) // 2, 3 * (n - SEG) // 4, n - SEG]
    centers = [s + SEG / 2 for s in starts]
    return np.interp(np.arange(n), centers, spots) + EDGE_MARGIN


def crop_inside_edges(im, w_in, h_in, edges):
    """Largest rectangle of ratio w_in:h_in that clears the measured borders."""
    w, h = im.size
    ratio = w_in / h_in
    top = depth_profile(edges["top"], w)
    bottom = depth_profile(edges["bottom"], w)
    left = depth_profile(edges["left"], h)
    right = depth_profile(edges["right"], h)

    def fits(x0, y0, rw):
        rh = rw / ratio
        x1, y1 = x0 + rw, y0 + rh
        if x1 > w or y1 > h:
            return False
        xs, ys = slice(int(x0), int(np.ceil(x1))), slice(int(y0), int(np.ceil(y1)))
        return (y0 >= top[xs].max() and y1 <= h - bottom[xs].max()
                and x0 >= left[ys].max() and x1 <= w - right[ys].max())

    best = (0, 0, 0)
    for step, xr, yr in [(4, range(0, w // 4, 4), range(0, h // 4, 4)), (1, None, None)]:
        if xr is None:  # refine around the best coarse spot
            bx, by = best[1], best[2]
            xr = range(max(0, bx - 6), bx + 7)
            yr = range(max(0, by - 6), by + 7)
        for x0 in xr:
            for y0 in yr:
                lo, hi = best[0], min(w - x0, (h - y0) * ratio)
                if hi <= lo or not fits(x0, y0, lo + 1):
                    continue
                while hi - lo > 0.5:
                    mid = (lo + hi) / 2
                    if fits(x0, y0, mid):
                        lo = mid
                    else:
                        hi = mid
                best = (lo, x0, y0)
    rw, x0, y0 = best
    rw = int(rw)
    rh = round(rw / ratio)
    return im.crop((x0, y0, x0 + rw, y0 + rh))


def shrink_circle(im, px):
    """Pull a round painting's circle in by px on every side and cut a fresh mask."""
    w, h = im.size
    d = min(w, h) - 2 * px
    x0, y0 = (w - d) // 2, (h - d) // 2
    im = im.crop((x0, y0, x0 + d, y0 + d))
    s = 4  # draw the mask large and shrink it, for a smooth edge
    mask = Image.new("L", (d * s, d * s), 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).ellipse((0, 0, d * s - 1, d * s - 1), fill=255)
    mask = mask.resize((d, d), Image.LANCZOS)
    a = np.minimum(np.asarray(im.getchannel("A")), np.asarray(mask))
    im.putalpha(Image.fromarray(a))
    return im


def sharpen_luma(rgb):
    """Unsharp mask on luminance only, then add the same change to R, G and B."""
    a = np.asarray(rgb).astype(np.int16)
    y = Image.fromarray(np.asarray(rgb.convert("L")))
    ys = y.filter(ImageFilter.UnsharpMask(radius=0.25, percent=40, threshold=3))
    delta = np.asarray(ys).astype(np.int16) - np.asarray(y).astype(np.int16)
    return Image.fromarray(np.clip(a + delta[:, :, None], 0, 255).astype(np.uint8))


def xmp(title, alt):
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return (
        '<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>'
        '<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">'
        '<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/"'
        ' xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"'
        ' xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/">'
        f'<dc:title><rdf:Alt><rdf:li xml:lang="x-default">{esc(title)}</rdf:li></rdf:Alt></dc:title>'
        f'<dc:description><rdf:Alt><rdf:li xml:lang="x-default">{esc(alt)}</rdf:li></rdf:Alt></dc:description>'
        f'<dc:creator><rdf:Seq><rdf:li>{ARTIST}</rdf:li></rdf:Seq></dc:creator>'
        f'<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">© {ARTIST}. All rights reserved.</rdf:li></rdf:Alt></dc:rights>'
        f'<photoshop:Credit>{ARTIST}</photoshop:Credit>'
        '<xmpRights:Marked>True</xmpRights:Marked>'
        '</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>'
    ).encode("utf-8")


def main(src_dir, out_dir):
    here = os.path.dirname(os.path.abspath(__file__))
    paintings = json.load(open(os.path.join(here, "paintings.json")))
    os.makedirs(out_dir, exist_ok=True)
    report = {}
    for p in paintings:
        round_ = bool(p.get("round"))
        im = Image.open(os.path.join(src_dir, p["source"]))
        icc = im.info.get("icc_profile")
        if icc and icc != SRGB:
            im = ImageCms.profileToProfile(
                im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"),
                outputMode="RGBA" if round_ else "RGB")
        im = im.convert("RGBA" if round_ else "RGB")
        before = im.size
        if round_:
            if p.get("shrink"):
                im = shrink_circle(im, p["shrink"])
        elif p.get("edges"):
            im = crop_inside_edges(im, p["w_in"], p["h_in"], p["edges"])
        else:
            im = crop_to_ratio(im, p["w_in"], p["h_in"])
        if p.get("rotate"):
            # Quarter turns only, which are lossless. 90 = counterclockwise.
            im = im.transpose({90: Image.Transpose.ROTATE_90,
                               -90: Image.Transpose.ROTATE_270,
                               180: Image.Transpose.ROTATE_180}[p["rotate"]])
        sw = im.size[0]
        widths = [w for w in WIDTHS if w <= sw]
        if not widths or sw > widths[-1] * 1.1:
            widths.append(sw)
        base = f'{slug(p["title"])}-oil-on-panel'
        meta = xmp(p["title"], p["alt"])
        sizes = []
        for w in widths:
            h = round(im.size[1] * w / sw)
            if round_:
                r = im.convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA")
                rgb = sharpen_luma(r.convert("RGB"))
                out = rgb.copy()
                out.putalpha(r.getchannel("A"))
            else:
                out = sharpen_luma(im.resize((w, h), Image.LANCZOS) if w != sw else im)
            stem = os.path.join(out_dir, f"{base}-{w}w")
            out.save(stem + ".avif", quality=60, speed=4, icc_profile=SRGB, xmp=meta)
            out.save(stem + ".webp", quality=80, method=6, icc_profile=SRGB, xmp=meta)
            if round_ and w <= 800:
                # PNG is only a fallback for very old browsers, so keep it small.
                info = PngImagePlugin.PngInfo()
                info.add_itxt("XML:com.adobe.xmp", meta.decode("utf-8"))
                out.save(stem + ".png", optimize=True, icc_profile=SRGB, pnginfo=info)
            elif not round_:
                out.save(stem + ".jpg", quality=84, optimize=True, progressive=True,
                         icc_profile=SRGB, xmp=meta)
            sizes.append([w, h])
        report[p["source"]] = {"base": base, "before": before, "cropped": im.size, "sizes": sizes}
        print(p["title"], before, "->", im.size, [s[0] for s in sizes])
    json.dump(report, open(os.path.join(here, "paintings-report.json"), "w"), indent=1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
