# Sajith Babu: personal website

Personal portfolio site for Sajith Babu, General Manager at Chakiat Shipping
Services Pvt. Ltd., representing Regional Container Lines (RCL), Cochin.

A static site with no build step: open `index.html` in a browser to preview it.

## Editing the content

All text, links and image paths are in **`js/content.js`**:

- Wrap words in `*asterisks*` to colour them red.
- Use `\n` for a line break and `\n\n` for a new paragraph.
- Leave a section empty (`[]` or `""`) to hide it, along with its menu link.
- To add a gallery photo, put it in `img/projects/` (740 × 540, or 1480 × 1080
  for sharper screens) and add a line to `projects.items`.

The page title and the link-preview description are at the top of `index.html`.

## Folder layout

| Path | What it holds |
|---|---|
| `index.html` | Page structure |
| `js/content.js` | All site content (edit this) |
| `js/render.js` | Builds the page from `content.js` |
| `js/interface.js` | Menu, carousels and animations |
| `css/style.css` | Styles |
| `img/` | Photos and logo |
| `fonts/` | Inter font (SIL Open Font License) |

## Deploying on Cloudflare

1. In Cloudflare: **Workers & Pages → Create → Import a repository**, then pick this repository.
2. Leave the build command empty. Set the deploy command to `npx wrangler deploy`
   (`wrangler.jsonc` serves the site root; `.assetsignore` keeps repo files out).
3. Every push to the main branch then publishes automatically.

Or from the terminal: `npx wrangler deploy`.
