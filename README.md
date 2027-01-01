# Savan K. — Static portfolio site

This is a **standalone static website** made with HTML, CSS and plain JavaScript. It does not need React, a database, a server, or a build step.

> **Sample content warning:** The portrait, project concepts, statistics, work history and article ideas in this package are placeholders. Replace them with accurate information and your own images before publishing. No sample project outcomes are verified business results.

## Preview it

1. Unzip the folder.
2. Open `index.html` in a current web browser.
3. For deployment, upload the complete folder to a static website host. Keep the folder structure intact.

The site uses only local files for its layout and portrait. The system font stack is local, so the page does not require a font or JavaScript library download. (The sample portrait is from Unsplash; see their license note below.)

## Edit your content

Open `content.js` in a text editor. It contains the editable portfolio content in one place:

- `personal` — name, role, location, intro, availability and portrait path.
- `about` — about copy and the four sample statistics.
- `capabilities` — three lists of topics shown in the moving skill strips. Edit the words in these lists to update each strip.
- `projects` — project titles, categories, short descriptions, tags and the sample case-study details.
- `experiences` — company, role, dates and description for each timeline entry.
- `articles` — article titles, descriptions, categories and reading times.
- `contact` — email, phone and social profile links.

Use straight quote marks (`"`) around text. Each item in a list needs a comma between it and the next item.

### Add a project

Copy one complete object inside `projects`, paste it before the closing `]`, then change its values. Give each project a unique `id`. The `category` must be `Mobile`, `Web` or `Case Studies` for the supplied filters. Keep `art` set to `pexo`, `logistics`, `builder` or `upvoit` to use one of the included illustrated mockups. Add or remove tags in its `tags` list. Write `overview`, `challenge`, `approach` and `outcome` as truthful information. Do not copy the fictional outcomes as real results.

### Add an experience entry

Copy one object inside `experiences`, paste it into that list, and replace the company, role, dates and description. The timeline is generated automatically.

### Add an article

Copy one object inside `articles`. Replace its title, description, category and reading time. Leave `href` empty until the real article URL exists; the site will show “link to be added” instead of a dead link. To link a real article, put its full URL between the quotes after `href`.

### Replace the portrait

Put your image in `assets/images/` and update `personal.profileImage` to its relative path. For example:

```js
profileImage: "assets/images/my-portrait.jpg",
profileAlt: "Savan K. in a bright studio"
```

If the image path is empty or the image cannot load, the page displays a designed initials fallback instead. The included sample headshot is not a verified image of Savan.

### Add real contact and social links

Set `contact.email` and `contact.phone` to your own details. The email button then uses `mailto:`; the call button uses `tel:`. They stay inactive while those values are blank. Add full profile URLs to each social item's `href`. Blank social links are shown as “ADD LINK” placeholders rather than misleading visitors.

## Change the look

- `styles.css` holds layout, typography, colors, theme styles, responsive rules and motion.
- The light/dark color tokens are at the top of `styles.css`. Change those variables to update the palette.
- The theme button remembers the chosen theme in that browser. First visit starts in light mode.
- The project artwork is hand-built HTML/CSS in `main.js` and `styles.css`; it is sample interface illustration, not a screenshot of a real shipped product.

## Included interactions

- Sticky navigation, active section marker and touch-friendly mobile menu.
- Light/dark switch that remembers its setting.
- Project category filters and accessible detail dialog.
- Expandable experience timeline.
- Three continuous, alternating skill strips that pause on hover.
- Subtle scroll reveals, hover states and a reduced-motion alternative.
- Local portrait image plus a graceful fallback.

## Image note

The sample portrait is sourced from Unsplash. Unsplash says its images may be used for most personal, commercial and editorial projects without requesting permission or providing credit; credit is appreciated. Check the current terms and restrictions before using an image in a published project: [Unsplash image-use guidance](https://help.unsplash.com/en/articles/2612315-can-i-use-unsplash-images-for-personal-or-commercial-projects).

## Package contents

```text
index.html
styles.css
main.js
content.js
assets/
  favicon.svg
  images/
    profile.jpg
README.md
```
