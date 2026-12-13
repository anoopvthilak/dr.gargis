# Dr. Gargi’s homepage preview

A homepage-only Next.js App Router review build. It is configured with `noindex, nofollow`; this is not a substitute for private hosting or access control. No hosting access control is configured in this local project.

## Preview locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. Run `npm run lint` and `npm run build` for checks.

## Editing the preview

- `content/home.js` contains navigation, concern categories, care cards, consultation steps and article titles.
- `app/page.js` contains the remaining section copy, founder placeholder, story placeholders and contact preview.
- `public/images/` contains temporary illustrative photographs. Replace them with approved assets and update paths in `content/home.js` and `app/page.js`. The founder portrait is intentionally a labelled placeholder.
- `app/globals.css` contains the visual design and responsive styles; `components/Interactions.js` contains the menu, concern selector and motion behaviour.

The contact form is disabled and does not submit or store information. Inner pages, live enquiries and appointment scheduling are outside this milestone. Confirm rights and suitability of all temporary images before publication.
