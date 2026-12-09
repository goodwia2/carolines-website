// ============================================================
//  THE PAINTING LIST: this is the only file to edit to add work.
//
//  To add a painting:
//    1. Put the photo in assets/paintings/ (a JPG ~2000px on the long edge)
//    2. Copy one of the blocks below and change the details.
//
//  id:         short, unique, no spaces (used in the page address)
//  width/height: in cm; leave as null to hide the dimensions line
//  frame:      e.g. "Natural oak frame"; leave "" to hide it
//  about:      a sentence or two about the painting, shown on its page
//  medium:     e.g. "Acrylic on canvas"; leave "" to hide it
//  season:     "Spring", "Summer", "Autumn" or "Winter"
//  painted:    date painted, written year-month-day, e.g. "2025-10-12"
//  price:      in AUD, no $ sign
//  spotlight:  1, 2 or 3 shows it on the home page in that order
//              (and under "Spotlight paintings")
//  sold:       true moves it to "Archive" and hides the price
// ============================================================

const ARTIST = "Caroline Sleigh";
const INSTAGRAM = "https://www.instagram.com/carolinesleighpaintings/";
// Shown on the Contact page; "Enquire" links use it too
const CONTACT_EMAIL = "carolinesleigh@gmail.com";

const artworks = [
  {
    id: "garden",
    title: "Garden",
    image: "assets/paintings/garden.jpg",
    year: "",
    medium: "Acrylic on canvas",
    season: "Spring",
    painted: "2025-10-12",
    width: 80, height: 60,
    frame: "Unframed, ready to hang",
    about: "A chinoiserie-style garden wall of blossom, peonies and a little bird, built up in soft layers of pink and sage.",
    price: 950,
    spotlight: 1,
  },
  {
    id: "cecile-brunner",
    title: "Cécile Brünner",
    image: "assets/paintings/cecile-brunner.jpg",
    year: "",
    medium: "Oil on canvas",
    season: "Spring",
    painted: "2025-11-03",
    width: 40, height: 50,
    frame: "White float frame",
    about: "Her favourite climbing rose, picked from the garden and piled into a simple white vase.",
    price: 600,
  },
  {
    id: "daffodils",
    title: "Daffodils",
    image: "assets/paintings/daffodils.jpg",
    year: "",
    medium: "Acrylic on canvas",
    season: "Spring",
    painted: "2026-09-08",
    width: 45, height: 60,
    frame: "White float frame",
    about: "The first daffodils of spring, bright against a blue and white vase and a pale wall.",
    price: 750,
    spotlight: 3,
  },
  {
    id: "amsterdam",
    title: "Amsterdam",
    image: "assets/paintings/amsterdam.jpg",
    year: "",
    medium: "Oil on board",
    season: "Winter",
    painted: "2026-07-19",
    width: 40, height: 50,
    frame: "Natural oak frame",
    about: "Yellow tulips glowing against a deep charcoal background, inspired by the Dutch flower markets.",
    price: 800,
  },
  {
    id: "wanaka",
    title: "Wanaka",
    image: "assets/paintings/wanaka.jpg",
    year: "",
    medium: "Acrylic on board",
    season: "Winter",
    painted: "2025-06-24",
    width: 75, height: 50,
    frame: "Natural oak frame",
    about: "A still winter morning on Lake Wānaka, with pink-tipped clouds over the snowy peaks.",
    price: 700,
  },
  {
    id: "glendhu-bay",
    title: "Glendhu Bay",
    image: "assets/paintings/glendhu-bay.jpg",
    year: "",
    medium: "Acrylic on canvas",
    season: "Autumn",
    painted: "2025-04-16",
    width: 91, height: 61,
    frame: "Natural oak frame",
    about: "Golden autumn poplars and patchwork hills reflected in the bright blue of Glendhu Bay.",
    price: 700,
    sold: true,
  },
  {
    id: "hydrangeas",
    title: "Hydrangeas",
    image: "assets/paintings/hydrangeas.jpg",
    year: "",
    medium: "Acrylic on canvas",
    season: "Summer",
    painted: "2026-01-22",
    width: 80, height: 60,
    frame: "Unframed, ready to hang",
    about: "A big summer bunch of lime and blush hydrangeas on a bold blue striped tablecloth.",
    price: 850,
    spotlight: 2,
  },
  {
    id: "lemons",
    title: "Lemons",
    image: "assets/paintings/lemons.jpg",
    year: "",
    medium: "Oil on canvas",
    season: "Summer",
    painted: "2025-02-09",
    width: 75, height: 50,
    frame: "White float frame",
    about: "Lemons and a single pomegranate tumbling from a blue and white bowl, painted with a palette knife.",
    price: 900,
  },
  {
    id: "roses",
    title: "Roses",
    image: "assets/paintings/roses.jpg",
    year: "",
    medium: "Oil on canvas",
    season: "Summer",
    painted: "2025-12-14",
    width: 40, height: 50,
    frame: "White float frame",
    about: "Full-blown pink garden roses in a green glass jar, thick with palette knife texture.",
    price: 650,
  },
];
