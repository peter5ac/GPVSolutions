---
name: GPV Solutions
description: The company page as a tabletop adventure module, navigated by a keyed blue map.
colors:
  cover: "#b8321c"
  cover-deep: "#8e2412"
  cover-soft: "#ffe9e2"
  stone: "#1f66a5"
  stone-deep: "#0e3a63"
  grid: "#a9c8e4"
  torch: "#ffd45e"
  torch-soft: "#fff0c2"
  wash: "#e4eff9"
  ink: "#12202b"
  ink-soft: "#3b4c5a"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Sofia XC, Avenir Next Condensed, Roboto Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 8.6vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.85
  room-title:
    fontFamily: "Sofia XC, Avenir Next Condensed, Roboto Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.95
  headline:
    fontFamily: "Sofia XC, Avenir Next Condensed, Roboto Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)"
    fontWeight: 900
    lineHeight: 0.95
  key-numeral:
    fontFamily: "Sofia XC, Avenir Next Condensed, Roboto Condensed, Arial Narrow, sans-serif"
    fontSize: "2.35rem"
    fontWeight: 900
    lineHeight: 1
  subtitle:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.8vw, 1.35rem)"
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
  title-compact:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.15
  lead:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  action:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
  small:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  none: "0"
  full: "50%"
spacing:
  rule-gap: "0.6rem"
  flow: "1.4rem"
  gutter: "clamp(1rem, 4vw, 3rem)"
  panel-gap: "clamp(1.25rem, 3vw, 2.5rem)"
  column-gap: "clamp(2rem, 5vw, 4.5rem)"
  wing-lead: "clamp(3.5rem, 8vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.paper}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.cover-deep}"
    textColor: "{colors.paper}"
  link-enter:
    textColor: "{colors.stone}"
    padding: "0 0.35rem"
    height: "2.75rem"
    width: "4.75rem"
  key-row:
    textColor: "{colors.ink}"
    padding: "0.4rem 0.35rem"
  key-row-lit:
    backgroundColor: "{colors.torch-soft}"
  map-room:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
  map-room-lit:
    backgroundColor: "{colors.torch}"
  room-number:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    size: "1.15em"
  room-number-target:
    backgroundColor: "{colors.torch}"
    textColor: "{colors.ink}"
  read-aloud:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.none}"
    padding: "1.15rem 1.35rem"
  read-aloud-target:
    backgroundColor: "{colors.torch-soft}"
  secret-room:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.25rem, 3vw, 2.25rem)"
---

# Design System: GPV Solutions

## Overview

**Creative North Star: "The Keyed Blue Map"**

The page is a printed tabletop adventure module. A vermilion cover with an inset white rule names the company, a flat blue map with numbered white rooms is the way in, a room key sits beside it, and each room is then described in the manner of a module entry: a boxed passage to read aloud, a short block of facts, a handout, and a door out to the product.

The material is flat ink on paper. Color arrives in large solid fields, structure comes from printed rules of different weights, corners are square, and drawings are plain line work. Torch yellow is the one thing that moves through the system, marking whatever the visitor is looking at.

The product brief rules out four feelings: a generic tech startup, stiff corporate, toy-like or childish, and flashy or busy. The game vocabulary is carried by cartography and typesetting, and the words about each product stay plain.

**Key Characteristics:**
- One number per product, repeated on the map, in the key and at the room heading.
- Solid vermilion and blue fields against white paper.
- Heavy condensed headings over geometric book text.
- Square corners, printed rules and doubled frames; circles for numbered markers.
- Original line drawings in place of an icon library.
- Torch yellow for lit, current, chosen and focused states.

## Colors

A two-field printed palette, vermilion cover and blue map stone, lit by a single torch yellow over blue-tinted neutrals.

### Primary
- **Module Vermilion** (cover, #b8321c): The front cover band, the closing band, the filled action button, and the die favicon.
- **Pressed Vermilion** (cover-deep, #8e2412): Button hover and the bold labels in fact blocks.
- **Cover Blush** (cover-soft, #ffe9e2): Secondary text set on vermilion.

### Secondary
- **Map Stone** (stone, #1f66a5): The map ground, the full-bleed secret wing, the not-found page, text links on paper, and the scrollbar thumb.
- **Wall Blue** (stone-deep, #0e3a63): Map walls, doors, stairs, room symbols, legend and handout line art, and the heavy frames around rooms that sit on stone. The direction contract calls the symbols ink; the build draws them in this blue.
- **Grid Blue** (grid, #a9c8e4): The graph-paper squares inside map rooms and the 1px hairlines between fact rows and room entries.

### Tertiary
- **Torchlight** (torch, #ffd45e): A lit map room, the targeted room numeral, chosen seats, text selection and the outer focus halo.
- **Torch Glow** (torch-soft, #fff0c2): The paler light behind a highlighted key row and a targeted read-aloud box, where a full text block has to stay comfortable to read. The stylesheet writes this value literally; it has no custom property.

### Neutral
- **Printer's Ink** (ink, #12202b): Body text, section rules, read-aloud frames, handout borders, numbered discs and the inner focus outline.
- **Soft Ink** (ink-soft, #3b4c5a): Key descriptions, legend, captions and side notes on paper.
- **Paper** (paper, #ffffff): The page, room floors, and text and rules on vermilion or stone.
- **Read-Aloud Wash** (wash, #e4eff9): The tint behind read-aloud boxes, fills inside handout drawings, and the scrollbar track.

### Named Rules
**The Torch Rule.** Yellow means light falling on something: hovered, focused, targeted, chosen or selected. It is never a resting decoration or a button fill.

**The Two Fields Rule.** Large color belongs to the cover (vermilion) or the map stone (blue). Everything between them is white paper, and each field carries paper text.

## Typography

**Display Font:** Sofia XC at weight 900 (with Avenir Next Condensed, Roboto Condensed, Arial Narrow as loading fallbacks)
**Body Font:** Jost, variable weight (with system-ui)

Both faces are self-hosted WOFF2 files with `font-display: swap`.

**Character:** A tall, tightly leaded heavy condensed face shouts the module and room titles; a geometric book face does all the explaining, from long passages to map lettering.

### Hierarchy
- **Display** (900, clamp(3.25rem, 8.6vw, 6rem), 0.85, uppercase): The company name on the cover. Below 40rem it becomes clamp(3rem, 15.5vw, 5rem) and may wrap. The closing line uses the same face at clamp(2.25rem, 6vw, 4rem), line height 1.
- **Room Title** (900, clamp(2.5rem, 5vw, 3.75rem), 0.95, uppercase): Each room's name, beside its numbered disc. It is deliberately larger than the wing headline above it.
- **Headline** (900, clamp(2.25rem, 4.5vw, 3.25rem), 0.95, sentence case): Wing headings, each sitting on a 3px rule.
- **Key Numeral** (900, 2.35rem, 1): Room numbers in the key.
- **Subtitle** (Jost 800, clamp(1.15rem, 1.8vw, 1.35rem), 1.2, uppercase): The cover's subtitle, set with the blurb beside or below the name. The room key heading uses the same weight and case at 1.5rem.
- **Title** (700, 1.5rem, 1.15): Product names in the key.
- **Lead** (400, 1.1875rem, 1.55): Read-aloud passages and wing introductions. Read-aloud boxes stop at 38rem wide.
- **Body** (400, 1.0625rem, 1.55): Running text. Room text columns stop at 40rem.
- **Action** (600, 1.125rem): Filled button labels. Compact text links use 600 to 700 at body size.
- **Small** (400, 0.9375rem): Key descriptions, legend, captions, side notes and copyright.

Headings use balanced wrapping and paragraphs use pretty wrapping.

### Named Rules
**The Condensed Title Rule.** Sofia XC appears only at 900, for titles and large keyed numerals. Sentences, labels, buttons and small map lettering are Jost.

## Layout

A centered page of at most 76rem (`--page`) with a fluid gutter. Color bands run the full width while their contents hold the page measure.

The opening spread is the cover band over a two-column atlas: the map takes about three fifths (1.55fr) and the room key the rest (at least 19rem). The key stretches to the map's height and its rows share that height evenly.

Wings follow, separated by a generous lead. Three entry arrangements exist:
- **Great room:** text column beside a handout of at most 24rem, vertically centered, stacked entries divided by hairlines.
- **Paired rooms:** two equal columns sharing subgrid rows, so text blocks and handouts line up.
- **Secret rooms:** a full-bleed stone band holding two white framed rooms side by side, also on shared rows.

Spacing is tight inside an entry (0.6rem to 1.4rem) and wide between wings.

Responsive behavior:
- **Below 62rem:** every two-column arrangement becomes one column; map and key center at a 44rem maximum.
- **Below 52rem:** the cover blurb drops under the name and aligns left.
- **Below 40rem:** the die is hidden, map labels are removed, number pins and secret-door letters are enlarged, and fact rows stack label over value.

Interactive targets are at least 2.75rem tall; filled buttons are 3.25rem.

## Elevation & Depth

The system is flat. Depth comes from solid color fields, the contrast of white rooms on blue stone, and the weight of printed borders. The one resting shadow belongs to product screenshots, which lie on the page like loose handouts.

### Shadow Vocabulary
- **Handout lift** (`box-shadow: 0 14px 30px -14px rgb(14 58 99 / .55)`): Raster product images only, together with their 2px ink border.
- **Torch halo** (`box-shadow: 0 0 0 7px var(--torch)` with `outline: 3px solid var(--ink); outline-offset: 3px`): Keyboard focus on links. The paired ink and yellow rings read on paper, vermilion and stone alike.

### Named Rules
**The Printed Page Rule.** Surfaces carry no shadow. Only a handout image lifts, and only focus glows.

## Shapes

Every rectangle has square corners: rooms, boxes, buttons, images and bands. Circles are reserved for numbered markers (room discs and map pins) and for the drawn symbols themselves.

Border weight carries hierarchy:
- **1px grid blue:** dividers between fact rows and entries.
- **2px ink:** read-aloud boxes and handout images.
- **3px:** ink rules under wing headings; the paper frame on the cover; the wall-blue frame around each key row.
- **5px to 6px wall blue:** rooms standing on stone, including the not-found room.

Doubled frames add a second 1px line offset outside the border: 4px on the cover, 3px around a read-aloud box.

Drawings are inline SVG line work with round joins and caps, stroked in wall blue (3.5 units on the map, 4 in handout art, 2 in the legend). The one emblem is a twelve-sided die in white line, drawn on the cover and as the favicon. Chevrons are two borders of a small square rotated 45 degrees.

## Components

### Buttons
Flat, square and direct, the door out of a room.
- **Shape:** square corners, at least 3.25rem tall.
- **Primary:** vermilion fill, paper text, action type, padding 0.6rem 1.5rem, followed by a drawn chevron. It sits 1.4rem below the preceding block.
- **Hover:** fill deepens to pressed vermilion over 0.2s; the chevron slides 0.25em right over 0.25s with `cubic-bezier(.16, 1, .3, 1)`.
- **Focus:** the shared ink outline and torch halo.

### Enter Link
The compact action in each key row: stone blue, bold, no fill, with the same chevron. Hover underlines it and nudges the chevron.

### Navigation: Map and Room Key
There is no navigation bar. The map and key are two views of one list.
- **Key row:** drawn as a small room from the map: a 3px wall-blue frame, a gridded stone-blue tile holding a white numeral, then product name, one plain sentence and an Enter link. Rows sit 0.5rem apart. The tile and text jump to the room description; Enter leaves for the product, and hovering the text underlines the name. Below 40rem the tile narrows and the name drops to 1.25rem.
- **Map room:** a white gridded floor with a line symbol, an ink number pin and a name haloed in the floor color. The whole room is one link.
- **Linked light:** hovering or focusing either side turns the room torch yellow and its key row torch glow. A focused room also takes a 6px ink floor outline.
- **Arrival:** once on load a torch passes through the rooms in number order (1.1s each, 0.18s apart), only when motion is allowed. Rooms are readable throughout.
- **Legend:** a wrapping row of small drawn symbols with soft ink labels under the map.
- **Return:** a skip link leads to the descriptions, and a link in the closing band leads back to the map.

### Room Heading
The room name preceded by its number in an ink disc. When the room is the link target, the disc turns torch yellow.

### Read-Aloud Box
The signature passage. Wash fill, 2px ink border with an offset 1px outer line, lead type. One in each room description, holding the plain account of what the product does. The doubled ink frame belongs to descriptions only; the key never uses it. It turns torch glow when its room is targeted.

### Fact Block
A definition list under the passage: bold pressed-vermilion label in an 8.5rem column, value beside it, a grid hairline under each row. A side note, where needed, follows in small soft ink.

### Handouts
Figures with a centered small caption. Product screenshots carry a 2px ink border and the handout lift; phone shots stop at 17rem wide, a wide panel at 26rem in a 4:3 crop. Paired secret rooms both use the panel so their images line up. Where no screenshot may be used, an original line drawing takes the same place without border or shadow. Imagery comes only from the products' live sites or store listings and shows no identifiable people.

### Secret Room
A white square panel with a 5px wall-blue frame on the stone band. It is the one enclosed container for room entries.

### Cover and Closing Bands
Vermilion bookends. The cover holds the die, the name and the blurb inside the doubled paper frame. The closing band centers one condensed line, the return link and the copyright.

### Link Preview
`public/images/map-preview.png` (1200 by 630) is the room map centered on map stone with larger labels, used as the Open Graph image. Render it again whenever the map changes.

### Off the Map
The not-found page: a stone field holding a single white room with a 6px frame, centered, with a heading, a sentence and the primary button.

## Do's and Don'ts

### Do:
- **Do** give each product one number and repeat it on the map, in the key and at its room heading.
- **Do** keep corners square and let border weight show hierarchy.
- **Do** keep fills flat and put large color only on the cover and the stone.
- **Do** use torch yellow for state: hover, focus, target, selection and choice.
- **Do** pair every hover light with the same keyboard focus behavior, with the ink outline and torch halo on links.
- **Do** write room text plainly, and label personal and unofficial projects as such.
- **Do** draw new symbols as inline SVG line work in wall blue with round joins.
- **Do** keep text at WCAG AA contrast and keep motion optional under reduced-motion settings.

### Don't:
- **Don't** drift toward a generic tech startup, stiff corporate, toy-like or childish, or flashy and busy look.
- **Don't** round the corners of boxes, buttons or images.
- **Don't** add shadows to panels or buttons; the handout lift belongs to screenshots.
- **Don't** use torch yellow as resting ornament or as a button fill.
- **Don't** set sentences or button labels in the condensed face, or use it at any weight but 900.
- **Don't** substitute an icon font or character glyphs for drawn symbols; the lettered secret door and numbered die are part of the drawings.
- **Don't** show photos or show data from a customer's box office, or any image with identifiable people.
