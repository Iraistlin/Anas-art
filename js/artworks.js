/* Liz Miranda's paintings
   -----------------------
   This is the only file you need to edit when a painting is added,
   sold, or given a new price.

   To add a painting:
   1. Put the photo in the images/ folder.
      jpg, png, and webp all work. Name it something simple,
      like images/blue-vase.jpg
   2. Copy one of the { ... } blocks below, including the comma.
   3. Paste it where you want it to appear.
      Higher in the list means earlier on the Portfolio page and the Shop page.
   4. Change the words, save, and refresh the page.

   The homepage Portfolio row shows every piece that has a picture.
   portfolio.html shows that list, then the black placeholders.
   The homepage Shop shows the eight pieces with shopHome set to true.
   The Portfolio is a showcase: tiles show the title only, and the
   detail opened from a Portfolio tile has no price and no Buy buttons.
   shop.html shows every piece that has a picture, with its price.
   Buy buttons stay on the Shop detail, and only when a checkout link is set.

   To replace a black tile, fill in image, title, and price, then set blank to false.

   The real paintings also have web sizes made by tools/make-web-images.py:
   photo                 The start of the file names, without the width,
                         for example images/paintings/candle-oil-on-panel.
                         The page adds -480w.avif, -480w.webp and so on.
   widths                The widths that were made, in pixels.
   width, height         The largest picture's size, so the page keeps
                         its space while the picture loads.
   round                 true for a round panel. Its pictures have a
                         clear background and a PNG fallback.
   alt                   One plain sentence saying what the painting shows,
                         for screen readers and search.

   status                "available", "sold", or "not-for-sale"
   price                 Shop only. What to show when status is
                         "available", for example "$1,200". Use "" to
                         show "Price on request".
   checkoutLink          A checkout page link for this painting, such as a
                         Stripe Payment Link (https://buy.stripe.com/...).
                         Buyers pay there by card, Apple Pay, Google Pay or
                         Cash App, whichever the account has turned on.
                         When it is filled in, Get yours appears.
   paypalLink            A PayPal payment link. With a checkout link, it shows
                         as a second button, Pay with PayPal. Alone, it is
                         the Get yours button.
   paypalButtonId        Hosted button id, if you have an id instead of a link.
   shopHome              true puts the piece in the eight on the homepage Shop.
   blank                 true draws a solid black tile on the Portfolio page.
                         These tiles are left out of the Shop.

   proof                 Optional. One true line that shows the painting is
                         wanted, shown right under its title. For example a
                         real show it hung in, or a real collector's words
                         with their permission. Leave "" when there is none.
                         Never write a review that nobody gave.

   Do not put a password or secret key in this file. Payment links are
   meant to be public. Passwords and secret keys are not.
*/

/* Shop details shown beside every Buy button.
   Fill these in so buyers know the whole cost and the terms before they pay.
   While they are "", the painting page points to the Before you buy questions. */
window.SHOP_INFO = {
  // Where "Ask about this painting" emails go.
  email: "lizmirandaart@gmail.com",
  // One sentence: where it ships from, how soon, and what shipping costs.
  shipping: "Ships from Texas, packed for the trip, to US addresses only.",
  // One sentence: the return terms.
  returns: "Returns within 14 days of delivery."
};

window.ARTWORKS = [
  {
    id: "study-of-sculpture",
    shopHome: true,
    title: "Study of Sculpture",
    year: "",
    medium: "Oil on panel",
    size: "7 × 5 in",
    status: "available",
    price: "$85",
    image: "images/paintings/study-of-sculpture-oil-on-panel-800w.jpg",
    photo: "images/paintings/study-of-sculpture-oil-on-panel",
    widths: [480,  800,  1200],
    width: 1200,
    height: 857,
    alt: "Oil painting of a small pale sculpture shaped like an animal skull, set on a gray table against a dark gray wall, in muted grays and warm creams.",
    featured: false,
    description: "A small study of a pale sculpture shaped like an animal skull, in muted grays and warm creams.",
    checkoutLink: "https://buy.stripe.com/00wcN4gthe0HgDZ9fWcMM01",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "contour",
    shopHome: true,
    title: "Contour",
    year: "",
    medium: "Oil on panel",
    size: "5 × 7 in",
    status: "available",
    price: "$85",
    image: "images/paintings/contour-oil-on-panel-800w.jpg",
    photo: "images/paintings/contour-oil-on-panel",
    widths: [480,  800,  926],
    width: 926,
    height: 1296,
    alt: "Oil painting of a gray stone torso sculpture seen from the side, twisting upward against a warm peach background, with loose visible brushwork.",
    featured: false,
    description: "A stone torso sculpture turning upward, painted with loose strokes against warm peach.",
    checkoutLink: "https://buy.stripe.com/fZufZggthf4LevRgIocMM02",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "candle",
    shopHome: true,
    title: "Candle",
    year: "",
    medium: "Oil on panel",
    size: "4 × 8 in",
    status: "available",
    price: "$85",
    image: "images/paintings/candle-oil-on-panel-745w.jpg",
    photo: "images/paintings/candle-oil-on-panel",
    widths: [480,  745],
    width: 745,
    height: 1490,
    alt: "Oil painting of a lit white candle in a brass candlestick, its small flame glowing against a dark olive background above a pale blue cloth.",
    featured: false,
    description: "A lit candle in a brass holder, glowing against a dark olive ground.",
    checkoutLink: "https://buy.stripe.com/00wdR8a4T2hZcnJdwccMM03",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "white-roses",
    shopHome: true,
    title: "White Roses",
    year: "",
    medium: "Oil on panel",
    size: "10 × 8 in",
    status: "available",
    price: "$135",
    image: "images/paintings/white-roses-oil-on-panel-800w.jpg",
    photo: "images/paintings/white-roses-oil-on-panel",
    widths: [480,  800,  1200,  1600,  1858],
    width: 1858,
    height: 1486,
    alt: "Oil painting of two white roses with green leaves lying on a dark tabletop, a third rose half visible at the edge, in soft creams and grays.",
    featured: false,
    description: "Two white roses resting on a dark table, in soft creams and grays.",
    checkoutLink: "https://buy.stripe.com/8x25kC3Gvg8PafB2RycMM04",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "bouquet-of-roses",
    shopHome: true,
    title: "Bouquet of Roses",
    year: "",
    medium: "Oil on panel",
    size: "8 × 10 in",
    status: "available",
    price: "$135",
    image: "images/paintings/bouquet-of-roses-oil-on-panel-800w.jpg",
    photo: "images/paintings/bouquet-of-roses-oil-on-panel",
    widths: [480,  800,  1200,  1472],
    width: 1472,
    height: 1840,
    alt: "Oil painting of a bouquet of pink roses with white baby's breath and green leaves in a dark glass vase, set against a deep olive background.",
    featured: false,
    description: "Pink roses and baby’s breath in a dark glass vase against deep olive.",
    checkoutLink: "https://buy.stripe.com/cNi28q5OD9Kr1J5ak0cMM05",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "figure-study",
    title: "Figure Study",
    year: "",
    medium: "Oil on panel",
    size: "8 × 4 in",
    status: "available",
    price: "$85",
    image: "images/paintings/figure-study-oil-on-panel-800w.jpg",
    photo: "images/paintings/figure-study-oil-on-panel",
    widths: [480, 800, 1200, 1478],
    width: 1478,
    height: 739,
    alt: "Oil painting of a reclining nude figure lying on her back with one arm raised over her head, painted in warm flesh tones against a golden ochre background.",
    featured: false,
    description: "A reclining figure with one arm raised over her head, in warm flesh tones on golden ochre.",
    checkoutLink: "https://buy.stripe.com/aFafZg1yn5ub0F1dwccMM06",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "portrait-study",
    shopHome: true,
    title: "Portrait Study",
    year: "",
    medium: "Oil on panel",
    size: "6 × 6 in",
    status: "available",
    price: "$85",
    image: "images/paintings/portrait-study-oil-on-panel-800w.jpg",
    photo: "images/paintings/portrait-study-oil-on-panel",
    widths: [480,  800,  1112],
    width: 1112,
    height: 1112,
    alt: "Oil painting of a young woman with long dark brown hair, her head turned as she looks off to the side, in warm peach and sienna tones.",
    featured: false,
    description: "A young woman with long dark hair looking off to the side, in warm peach and sienna.",
    checkoutLink: "https://buy.stripe.com/9B6eVc3Gv09R9bxdwccMM07",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "pink-rose",
    shopHome: true,
    title: "Pink Rose",
    year: "",
    medium: "Oil on panel",
    size: "6 in round",
    status: "available",
    price: "$85",
    image: "images/paintings/pink-rose-oil-on-panel-800w.png",
    photo: "images/paintings/pink-rose-oil-on-panel",
    widths: [480,  800,  1121],
    width: 1121,
    height: 1121,
    round: true,
    alt: "Round oil painting of a single open pink and lavender rose with green leaves, set against a soft gray-green background.",
    featured: false,
    description: "A single open pink rose on a round panel, against soft gray green.",
    checkoutLink: "https://buy.stripe.com/3cIdR890PaOvdrN2RycMM08",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "eye-study",
    title: "Eye Study",
    year: "",
    medium: "Oil on panel",
    size: "4 × 4 in",
    status: "available",
    price: "$55",
    image: "images/paintings/eye-study-oil-on-panel-750w.jpg",
    photo: "images/paintings/eye-study-oil-on-panel",
    widths: [480,  750],
    width: 750,
    height: 750,
    alt: "Oil painting of a close-up human eye with a green iris, long dark lashes and a pink rim, painted in loose warm orange and peach strokes.",
    featured: false,
    description: "A close study of an eye with a green iris and long lashes, in loose warm strokes.",
    checkoutLink: "https://buy.stripe.com/fZu7sK5OD5ub87tgIocMM09",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "figure-in-oil",
    title: "Figure in Oil",
    year: "",
    medium: "Oil on panel",
    size: "6 × 4 in",
    status: "available",
    price: "$75",
    image: "images/paintings/figure-in-oil-oil-on-panel-800w.jpg",
    photo: "images/paintings/figure-in-oil-oil-on-panel",
    widths: [480,  800,  1112],
    width: 1112,
    height: 741,
    alt: "Oil painting of a reclining female nude lying back with her knees drawn up and one arm stretched out, on a gray ground in muted warm tones.",
    featured: false,
    description: "A reclining figure with knees drawn up, painted in muted warm tones on gray.",
    checkoutLink: "https://buy.stripe.com/00w8wOa4Te0H73p1NucMM0a",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "study-of-her",
    shopHome: true,
    title: "Study of Her",
    year: "",
    medium: "Oil on panel",
    size: "8 in round",
    status: "available",
    price: "$115",
    image: "images/paintings/study-of-her-oil-on-panel-800w.png",
    photo: "images/paintings/study-of-her-oil-on-panel",
    widths: [480,  800,  1200,  1514],
    width: 1514,
    height: 1514,
    round: true,
    alt: "Round oil painting of a woman in profile with short dark curly hair and bare shoulders, set against a deep rose-red background.",
    featured: false,
    description: "A woman in profile with short dark curls, on a round panel against deep rose red.",
    checkoutLink: "https://buy.stripe.com/14A8wO6SHf4L73pdwccMM0b",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "untitled",
    title: "Untitled",
    year: "",
    medium: "Oil on panel",
    size: "6 × 6 in",
    status: "available",
    price: "$85",
    image: "images/paintings/untitled-oil-on-panel-800w.jpg",
    photo: "images/paintings/untitled-oil-on-panel",
    widths: [480,  800,  1144],
    width: 1144,
    height: 1144,
    alt: "Oil painting of a seated nude figure seen from behind, leaning on one arm on a gray couch against a pale yellow wall, in soft warm tones.",
    featured: false,
    description: "A seated figure seen from behind on a gray couch, against a pale yellow wall.",
    checkoutLink: "https://buy.stripe.com/eVqbJ01yn09R9bxak0cMM0c",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "coming-1",
    title: "Coming Soon",
    year: "",
    medium: "",
    size: "",
    status: "not-for-sale",
    price: "",
    image: "",
    blank: true,
    featured: false,
    description: "A blank Portfolio tile. Add a picture, title, and price here, then set blank to false.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "coming-2",
    title: "Coming Soon",
    year: "",
    medium: "",
    size: "",
    status: "not-for-sale",
    price: "",
    image: "",
    blank: true,
    featured: false,
    description: "A blank Portfolio tile. Add a picture, title, and price here, then set blank to false.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "coming-3",
    title: "Coming Soon",
    year: "",
    medium: "",
    size: "",
    status: "not-for-sale",
    price: "",
    image: "",
    blank: true,
    featured: false,
    description: "A blank Portfolio tile. Add a picture, title, and price here, then set blank to false.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "coming-4",
    title: "Coming Soon",
    year: "",
    medium: "",
    size: "",
    status: "not-for-sale",
    price: "",
    image: "",
    blank: true,
    featured: false,
    description: "A blank Portfolio tile. Add a picture, title, and price here, then set blank to false.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  }
];
