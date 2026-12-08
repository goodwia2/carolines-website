// ============================================================
//  THE PAINTING LIST: this is the only file to edit to add work.
//
//  To add a painting:
//    1. Put the photo in assets/paintings/ (a JPG ~2000px on the long edge)
//    2. Copy one of the blocks below and change the details.
//
//  id:         short, unique, no spaces (used in the page address)
//  width/height: in cm; leave as null to hide the dimensions line
//  medium:     e.g. "Acrylic on canvas"; leave "" to hide it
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
    medium: "",
    width: null, height: null,
    price: 950,
    spotlight: 1,
  },
  {
    id: "cecile-brunner",
    title: "Cécile Brünner",
    image: "assets/paintings/cecile-brunner.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 600,
  },
  {
    id: "daffodils",
    title: "Daffodils",
    image: "assets/paintings/daffodils.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 750,
    spotlight: 3,
  },
  {
    id: "amsterdam",
    title: "Amsterdam",
    image: "assets/paintings/amsterdam.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 800,
  },
  {
    id: "wanaka",
    title: "Wanaka",
    image: "assets/paintings/wanaka.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 700,
  },
  {
    id: "glendhu-bay",
    title: "Glendhu Bay",
    image: "assets/paintings/glendhu-bay.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 700,
    sold: true,
  },
  {
    id: "hydrangeas",
    title: "Hydrangeas",
    image: "assets/paintings/hydrangeas.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 850,
    spotlight: 2,
  },
  {
    id: "lemons",
    title: "Lemons",
    image: "assets/paintings/lemons.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 900,
  },
  {
    id: "roses",
    title: "Roses",
    image: "assets/paintings/roses.jpg",
    year: "",
    medium: "",
    width: null, height: null,
    price: 650,
  },
];
