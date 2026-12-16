/* Liz Miranda's paintings
   -----------------------
   This is the only file you need to edit when a painting is added,
   sold, or given a new price. The pictures shipping with the site are
   free-license samples. Swap in a photograph of the real painting and
   change the words below.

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
  email: "analizettbm@gmail.com",
  // One sentence: where it ships from, how soon, and what shipping costs.
  shipping: "Ships from Texas to US addresses. Shipping is added at checkout: $15 up to 16 × 20, $25 up to 30 inches on a side, $50 for anything larger.",
  // One sentence: the return terms.
  returns: ""
};

window.ARTWORKS = [
  {
    id: "olive-leaves",
    shopHome: true,
    title: "Olive Leaves",
    year: 2025,
    medium: "Oil on canvas panel",
    size: "16 × 24 in",
    status: "available",
    price: "$480",
    image: "images/olive-leaves.svg",
    featured: false,
    description: "A sample print. Replace this file with a photograph of the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "vase-study",
    shopHome: true,
    title: "Vase Study",
    year: 2025,
    medium: "Oil on canvas panel",
    size: "16 × 24 in",
    status: "available",
    price: "$520",
    image: "images/vase-study.svg",
    featured: false,
    description: "A sample print. Replace this file with a photograph of the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "leaf-sprig",
    shopHome: true,
    title: "Leaf Sprig",
    year: 2024,
    medium: "Oil on canvas panel",
    size: "16 × 24 in",
    status: "sold",
    price: "",
    image: "images/leaf-sprig.svg",
    featured: false,
    description: "A sample print. This one is marked sold.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "leaf-sprig-two",
    shopHome: true,
    title: "Leaf Sprig II",
    year: 2024,
    medium: "Oil on canvas panel",
    size: "16 × 24 in",
    status: "available",
    price: "$440",
    image: "images/leaf-sprig-two.svg",
    featured: false,
    description: "A sample print. Replace this file with a photograph of the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "garden-terrace",
    shopHome: true,
    title: "Garden Terrace",
    year: 2025,
    medium: "Oil on stretched canvas",
    size: "24 × 36 in",
    status: "available",
    price: "$1,600",
    image: "images/garden-terrace.jpg",
    featured: false,
    description: "A sample photograph. Replace it with the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "on-the-canvas",
    shopHome: true,
    title: "On the Canvas",
    year: 2024,
    medium: "Oil on stretched canvas",
    size: "30 × 40 in",
    status: "available",
    price: "$1,800",
    image: "images/on-the-canvas.jpg",
    featured: false,
    description: "A sample photograph. The PayPal links below are stand-ins.",
    checkoutLink: "",
    paypalLink: "https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=PLACEHOLDER",
    paypalButtonId: "",
  },
  {
    id: "red-rose",
    shopHome: true,
    title: "Blush Roses",
    year: 2025,
    medium: "Oil on canvas panel",
    size: "20 × 24 in",
    status: "available",
    price: "$860",
    image: "images/red-rose.jpg",
    featured: false,
    description: "A sample photograph. Replace it with the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "open-sky",
    title: "Open Sky",
    year: 2025,
    medium: "Oil on canvas panel",
    size: "18 × 24 in",
    status: "available",
    price: "$720",
    image: "images/open-sky.jpg",
    featured: false,
    description: "A sample photograph. Replace it with the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "paint-water",
    shopHome: true,
    title: "Studio Brushes",
    year: 2023,
    medium: "Oil on stretched canvas",
    size: "24 × 30 in",
    status: "available",
    price: "$1,100",
    image: "images/paint-water.jpg",
    featured: false,
    description: "A sample photograph. Replace it with the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "mona-lisa",
    title: "Mona Lisa",
    year: 1503,
    medium: "Oil on poplar panel",
    size: "21 × 30 in",
    status: "not-for-sale",
    price: "",
    image: "images/mona-lisa.jpg",
    featured: false,
    description: "Leonardo da Vinci. Public domain, from Wikimedia Commons. A stand-in for the gallery, not a painting for sale.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "autumn-still",
    title: "Autumn Still",
    year: 2025,
    medium: "Oil on canvas panel",
    size: "16 × 20 in",
    status: "available",
    price: "$640",
    image: "images/autumn-still.svg",
    featured: false,
    description: "A sample still life. Replace this file with a photograph of the painting.",
    checkoutLink: "",
    paypalLink: "",
    paypalButtonId: "",
  },
  {
    id: "teal-wash",
    title: "Soft Wash",
    year: 2024,
    medium: "Oil on canvas panel",
    size: "16 × 20 in",
    status: "available",
    price: "$540",
    image: "images/teal-wash.jpg",
    featured: false,
    description: "A sample photograph. Replace it with the painting.",
    checkoutLink: "",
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
