# Liz Miranda

A portfolio for Liz Miranda, an oil painter in Texas. It is plain HTML, CSS, and a little JavaScript. There is no build step. Paths are relative, so the pages work when you open `index.html` on your computer and when Cloudflare serves the repository root.

The Portfolio and Shop show Liz's own paintings, listed in `js/artworks.js` with their pictures in `images/paintings/`. The About background and the round mark are still free-license samples, listed under Sample pictures.

**Portfolio hidden (Dec 18, 2026).** Liz asked to hide the Portfolio for now. The header link, the homepage Portfolio row and the **See the portfolio** button are removed, `portfolio.html` is marked `noindex` and left out of `sitemap.xml`, but the page itself still works. To bring it back, restore those from the commit "Hide the portfolio and the home intro text" (or its pull request), set the robots tag back to `index, follow` and add the sitemap line again. The home intro heading and line were removed at the same time; the page keeps a hidden heading for screen readers.

## What is on the page

The sections follow the layout Liz designed, top to bottom:

1. Header — round mark and the name, then Home, About Me, Shop, Contact (Portfolio is hidden for now). It stays at the top while you scroll on wider screens.
2. About Me — the Dear Reader letter, over a studio picture. It is the first thing under the header.
3. Home — the **Find your painting** button (the intro heading and line were removed).
4. Portfolio (hidden for now) — one sideways row of the paintings that have pictures. Each tile shows the title only. The row ends with a **See all** tile. The **See all 12 paintings** link above the row opens the same page, and the number counts itself from `js/artworks.js`.
5. Shop — eight paintings, four across, with the title and price under each one. **See the whole shop** opens the Shop page. Three short notes sit under it: every painting is an original, where to read about shipping and returns, and the ways to pay that Stripe checkout offers: card, Apple Pay, Link, Cash App Pay or bank.
6. Before you buy — four short notes on shipping, care, drying and returns, with an **Ask Liz a question** button. Edit them in `index.html`.
7. Footer — name, **Back to top**, contact, and two social icons.

`portfolio.html` is the full Portfolio: every entry in `js/artworks.js`, four across, including the solid black placeholders. Portfolio tiles show the title only. `shop.html` is the full Shop: every painting that has a picture, with its price. The two **See all** links do not go to the same page. The header links use those same two pages.

Click a painting to open it. From the Portfolio, the detail shows the title, year, medium, size, and description. From the Shop, it also shows how to buy it:

- An available painting with a checkout link shows its price on the button, for example **Get yours, $1,800**. With a PayPal link too, **Pay with PayPal** sits beside it.
- An available original says "One of one. This is the only original."
- A painting with a price but no links says "Online checkout for this painting opens soon." There is no email button for buying.
- A sold painting says so and offers **Ask about similar work**.

**See it on a wall** draws the painting to scale above an 84 inch sofa, using the `size` field. It understands sizes such as `24 × 36 in` and `60 x 90 cm`.

## Add a painting

1. Put the photo in the `images/` folder.
   JPEG, PNG, and WebP all work. A simple name is easiest, such as `blue-vase.jpg`.
2. Open `js/artworks.js`.
3. Copy one of the `{ ... }` blocks, including the comma after it.
4. Paste it where the painting should appear. Higher in the list means earlier on the Portfolio page and the Shop page.
5. Fill in the title, year, medium, size, price, and a sentence of description.
6. Set `image` to the file you added, for example `images/blue-vase.jpg`.
   A bare file name such as `blue-vase.jpg` is fine too. The site looks in `images/` for it.
7. Set `shopHome` to `true` if it should also be one of the eight paintings on the homepage Shop. Leave it off to show the painting only on the full Portfolio and Shop pages.
8. Save the file and refresh the browser.

### Web sizes for a real painting

The paintings in `images/paintings/` come in several widths and formats, so phones load small files and large screens get sharp ones. To make them for a new painting:

1. Put the edited photo in a folder, cropped to the painting's edges.
2. Add the painting to `tools/paintings.json`: the photo's file name, the title, the width and height in inches, `"round": true` for a round panel, and a one-sentence `alt` that says what the painting shows. If the photo still shows table, shadow or panel edge around the painting, add `"edges"`: for each side (`top`, `bottom`, `left`, `right`), how many pixels deep the dark border reaches at five evenly spaced spots along that side, start to end. For a round panel, `"shrink"` pulls the circle in by that many pixels to drop a dark rim. If the photo was taken turned sideways, give the width, height and edges as the photo shows them and add `"rotate"` (`90` turns it counterclockwise, `-90` clockwise) to turn it the way the painting hangs.
3. From the repository root run `python3 tools/make-web-images.py PHOTO_FOLDER images/paintings` (needs Python with Pillow 11 or later and NumPy).

The script only crops, resizes and sharpens lightly. It crops the photo to the painting's exact proportions: with `edges` it takes the largest rectangle that stays inside them (plus 3 pixels), and without them it trims the least it can from the long side. It makes widths of 480, 800, 1200, 1600 and 2400 pixels (never larger than the photo, plus the photo's own width), and saves each as AVIF, WebP and JPEG in sRGB with the artist's name and copyright in the file. Round panels keep a clear background and get a small PNG in place of the JPEG. `tools/paintings-report.json` lists the sizes it made.

In `js/artworks.js`, set `photo` to the start of the file names (for example `images/paintings/candle-oil-on-panel`), `widths` and `width`/`height` from the report, `image` to the 800 pixel JPEG (or the largest under it), and `alt` to the same sentence. The `tools` folder is not uploaded to the site.

The homepage Portfolio row lists every piece that has a picture. `portfolio.html` lists those and then the black placeholders. The homepage Shop lists the pieces with `shopHome: true` (eight of them). `shop.html` lists every piece that has a picture.

A black tile is an entry with `blank: true` and `image: ""`. The title on those tiles is **Coming Soon**. To use the spot, set `image`, `title`, and `price`, then set `blank` to `false`.

`status` is one of:

- `"available"` — shows the price on the Shop. **Get yours** appears on the Shop detail when a checkout or PayPal link is set
- `"sold"` — shows **Sold** on the Shop
- `"not-for-sale"` — shows **Not for sale** on the Shop

Leave `price` as `""` when you would rather show "Price on request" on the Shop. The Portfolio does not show a price line.

Every painting on the current list is oil on panel.

Each painting can be linked directly. Candle, for example, is `portfolio.html#painting-candle` (no price or Buy buttons) or `shop.html#painting-candle` (price and Buy buttons).

## Checkout links

Buy buttons stay hidden until a painting has a link. Each painting has two fields in `js/artworks.js`:

- `checkoutLink` is the main **Get yours** button. Use a Stripe Payment Link (`https://buy.stripe.com/...`), with Cards, Apple Pay, Google Pay and Cash App Pay turned on in Stripe's payment method settings.
- Since Dec 18, 2026 every painting for sale has its own live Stripe Payment Link on Ana's account. Each adds a $15 US shipping line and sales tax, asks for a US shipping address, and closes after one sale. Mark a painting `"sold"` once it sells.
- `test-listing.html` (served at `/test-listing`) is a hidden $0.50 listing for trying the checkout. It is `noindex`, not linked from any page and not in `sitemap.xml`.
- `paypalLink` adds **Pay with PayPal** beside it. If a painting has only a PayPal link, that becomes the **Get yours** button. `paypalButtonId` still works if PayPal gave you a hosted button id instead of a link.

Make one link per painting, at that painting's price, and paste it in. Leave a field as `""` when there is no link. Buttons only appear when the painting is `"available"`.

Do not put a password, API secret, or client secret in this file. A payment link is meant to be public. A password is not.

If a link contains the word `PLACEHOLDER`, the detail shows a warning under the button. Replace it before anyone uses it.

## Pricing

Every painting uses the same rule, so the same size and surface always get the same price:

1. Add the height and width in inches, then multiply by 7.5.
2. On stretched canvas, add 10%. Canvas panel uses the base price.
3. Round down to the nearest dollar amount ending in 5. This keeps prices just under round numbers, so $300 becomes $295.

| Size | Panel | Stretched canvas |
|---|---|---|
| 4 × 4 in | $55 | $65 |
| 4 × 6 in | $75 | $75 |
| 4 × 8 in, 5 × 7 in, 6 × 6 in | $85 | $95 |
| 8 × 8 in | $115 | $125 |
| 8 × 10 in | $135 | $145 |
| 16 × 20 in | $265 | $295 |
| 16 × 24 in | $295 | $325 |
| 18 × 24 in | $315 | $345 |
| 20 × 24 in | $325 | $355 |
| 24 × 30 in | $405 | $445 |
| 24 × 36 in | $445 | $495 |
| 30 × 40 in | $525 | $575 |

A round panel is priced as a square of its diameter, so a 6 inch round is priced as 6 × 6.

Start low and raise about 10% after a strong year. Avoid sales and markdowns, since lowering a price is harder on trust than raising one.

## Shipping

US shipping is a flat charge added at checkout, set by the painting's size (Zach, Dec 15, 2026):

| Size | Shipping |
|---|---|
| Up to 16 × 20 | $15 |
| Up to 30 inches on a side | $25 |
| Over 30 inches on a side | $50 |

Each Stripe Payment Link asks for the billing address, a US shipping address and a phone number, and carries the shipping charge for that painting's size.

## Shop details and proof lines

At the top of `js/artworks.js`, `SHOP_INFO` holds the shop email and two short lines:

- `shipping`, for example "Ships from Texas in 5 days. Free in the US."
- `returns`, for example "Returns within 14 days of delivery."

When both are blank, the detail links to the Before you buy notes instead. Only write what is true.

Each painting can also have a `proof` line, shown right under its title. Use it only for something real, such as "Shown at the Austin Spring Show, 2026" or a short quote from a collector who agreed to it. Leave it out when there is nothing to say. Never make one up.

## Change the words and the contact links

In `index.html`:

- The About letter is Liz’s text. Edit it in the About section if a line should change.
- The questions under the Shop (Shipping, Care, Drying and varnish, Returns) are in the Questions section of `index.html`. Returns: 14 days from delivery, buyer pays return shipping, refund of the painting price, damage reported within 48 hours with photos, commissions final sale. Change the window there and in `SHOP_INFO.returns` in `js/artworks.js` together.
- The email is `lizmirandaart@gmail.com`, on every page and in `SHOP_INFO`.
- The footer icons link to Liz's Instagram (`https://www.instagram.com/lizmirandaart`) and YouTube (`https://www.youtube.com/@Artstudioliz`).

The round mark is `images/mark.jpg`. The studio picture behind the letter is `images/about-studio.jpg`. Replace any of them with a photograph of the same name, or change the `src` in `index.html`. The same header and footer are on `portfolio.html` and `shop.html`. The footer links to Liz's Instagram (lizmirandaart) and YouTube (@Artstudioliz) on each page.

## Cloudflare Workers

The live site is the `main` branch at https://lizmartstudio.com, deployed as a Worker with static assets. The project name in Cloudflare is `anas-art`. `wrangler.jsonc` points the assets at the repository root and attaches `lizmartstudio.com` and `www.lizmartstudio.com` as custom domains. The small Worker script, `worker.js`, sends `www.lizmartstudio.com` and the old `anas-art.zacharylinsenman101.workers.dev` address to `https://lizmartstudio.com` with a 301, keeping the path and query; every other request gets the site's files, so branch previews still work. `.assetsignore` leaves out git, this readme, the Wrangler config, `worker.js`, `node_modules`, and the unused Outfit 300 font file. Canonical links, `og:url`, `robots.txt` and `sitemap.xml` all use `https://lizmartstudio.com`.

In the Workers Builds settings for this repository, use:

| Setting | Value |
| --- | --- |
| Root directory | `/` |
| Build command | *(leave blank)* |
| Deploy command | `npx wrangler deploy` |

Merge to `main` and Cloudflare runs that deploy. The site is the files in the repository root (`index.html` and the folders next to it). Do not set a build command, and do not set an output directory other than the root. Paths in the page are relative, so they keep working on preview hosts too.

To check the upload list on your own computer, from the repository root:

```
npx wrangler deploy --dry-run
```

That prints what would be published. It does not need a Worker script.

## GitHub Pages, if you ever want it

Optional. The same files can be served from the repository root with no build.

1. On GitHub, open this repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/ (root)**.
5. Save.

The empty `.nojekyll` file tells GitHub to publish the folders as they are. Wrangler does not upload that file.

## Sample pictures

These stand in on the About background and the round mark until Liz's own photographs replace them.

| File | What it is | Credit |
| --- | --- | --- |
| `images/about-studio.jpg` | A woman painting outdoors | [Unsplash](https://unsplash.com/photos/1660092626225) |
| `images/mark.jpg` | Rose, cropped for the round mark | [Unsplash](https://unsplash.com/photos/1496062031456) |

Unsplash photos are used under the [Unsplash License](https://unsplash.com/license).

## Fonts

Cormorant Garamond (headings and painting titles) and Outfit (buttons, labels and small text) are included in `fonts/` under the SIL Open Font License. The license texts are `fonts/OFL-Cormorant-Garamond.txt` and `fonts/OFL-Outfit.txt`.

To use one font everywhere, set `--serif` to the same value as `--sans` near the top of `css/styles.css`.

## Link previews

Each page has preview tags for messages and social posts, using `images/share-preview.jpg` (1200 × 630, cropped from the studio picture). Once the site has its own address, change `og:image` in each page to the full address, such as `https://example.com/images/share-preview.jpg`, because some apps only read full addresses.
