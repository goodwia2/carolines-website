# Caroline Sleigh: paintings

A demo portfolio site for Caroline Sleigh's paintings. Plain HTML, CSS and JavaScript, with no build step.

Live at https://goodwia2.github.io/carolines-website/

## Preview it
Double-click `index.html` to open it in your browser.

## Add or change a painting
1. Put the photo in `assets/paintings/`. A JPG about 2000px on the long edge works well.
2. Open `js/artworks.js`, copy one of the blocks, and update the details (title, price, season, date painted, and so on). The notes at the top of that file explain each field.
3. Mark a painting `sold: true` to move it to the Archive.

Every page reads from `js/artworks.js`, so that's the only file to edit.

## Pages
- `index.html`: home
- `paintings.html`: the collection, with Spotlight / For sale / Archive filters
- `painting.html?p=<id>`: a single painting
- `about.html`, `contact.html`
- `v1/`: the first version of the site, kept for reference
- `v2/`: old links that now forward to the main pages

## Fonts
- Logo: Hey Pencil, cut down to the letters in "Caroline Sleigh" (`assets/fonts/`). It has a personal-use licence only, so buy a commercial licence from fontherapy.com before the site sells anything.
- Headings and text: Alte Haas Grotesk if installed, otherwise Helvetica.
- Add `?fonts` to any page address to try other heading and logo fonts. Only you see the picker.

## Enquiry form
The enquiry form only shows a thank-you message; it doesn't send anything yet. Connect it to a form service such as Formspree before relying on it.
