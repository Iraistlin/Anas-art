"""Make the web pictures for Liz Miranda's paintings.

Deterministic only: crop, resize, light sharpening. No generative or AI edits.

For each painting in paintings.json (next to this script):
  1. Crop to the painting's exact physical ratio by trimming the smallest
     amount from the long side, centered. Round paintings keep their circle.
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
        if not round_:
            im = crop_to_ratio(im, p["w_in"], p["h_in"])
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
