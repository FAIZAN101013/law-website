# Merrow Legal

A fictional law firm website concept built with HTML5, CSS3 and vanilla JavaScript. The site uses local photographs and fonts and needs no build step.

## Run locally

From the project directory, run `npx --yes http-server . -a 127.0.0.1 -p 4173`, then open [the local preview](http://127.0.0.1:4173/). If you already have Python 3, `python -m http.server 4173 --bind 127.0.0.1` works too. You can also open `index.html` directly to browse the concept.

- `index.html` contains the page, forms and dialogs.
- `css/style.css` contains the design system, responsive layout and motion.
- `js/main.js` handles navigation, booking, contact validation, FAQs in the assistant and scroll reveals.
- `assets/images/` contains the photographs. `assets/fonts/` contains the fonts and their licenses.

## Demo behavior

Use sample information in the forms. Booking previews a preferred date and time. It does not check availability or schedule an appointment. The contact form validates input in the browser and sends nothing. The AI assistant matches questions against built-in FAQ responses. It has no model or API connection. The forms and assistant do not persist data after a reload.

The phone action uses the fictional number +1 202-555-0142. WhatsApp opens its share interface with sample text and no preset recipient. The email address uses the reserved `.example` domain. The lawyer names and profiles are fictional. The stock portraits do not depict those fictional people.

## Image and font credits

- Exterior architecture by Amir Hosseini on [Unsplash](https://unsplash.com/photos/brown-concrete-building-during-daytime-3cl6impBd_8).
- Interior architecture from [Unsplash](https://unsplash.com/photos/interior-of-a-grand-building-with-arches-and-staircase-X92lAy_COng).
- Stock portraits from [Pexels 3769021](https://www.pexels.com/photo/3769021/), [Pexels 2182970](https://www.pexels.com/photo/2182970/) and [Pexels 3796217](https://www.pexels.com/photo/3796217/).
- Source Serif 4 and Manrope are distributed under the SIL Open Font License. License notices are in `assets/fonts/`.
