# Imaginarium Form Template

A lightweight, zero-backend HTML form template built for the Imaginarium team to ask structured clarifying questions of teammates and third-party collaborators — and get their responses back in a copy-paste-friendly format without requiring accounts, auth, or sign-ups from the respondent.

**Live (for the first form instance):** https://imaginebc.github.io/form/

---

## What it does

- Renders a polished single-page form driven by a JavaScript config
- Supports three question types: radio, radio-with-reveal-comment, and textarea
- Shows an optional collapsible "reference proposal" table inside any section
- Persists drafts to `localStorage` so respondents can pause and come back
- On submit, formats every answer as clean Markdown
- Lets the respondent return their answers via **Copy to clipboard**, **Download as .md**, or **Open email client** (`mailto:`)
- Works on GitHub Pages with zero build step and no backend dependencies
- Fully responsive (mobile-primary, since Imaginarium is mobile-primary)

## How to use it for a new question set

1. Fork this repo (or copy its files into a new repo)
2. Open `app.js` and edit the `FORM_CONFIG` object at the top — everything about the form is controlled from that one object
3. Bump the `formId` to a new unique string so old drafts don't collide with the new form
4. Commit and push to `main`
5. In GitHub **Settings → Pages**, set Source to `main` branch, root (`/`) — Pages will auto-deploy
6. Share the Pages URL with your respondent

That's it. No install, no build, no backend service to provision.

## Project structure

```
form/
├── index.html      Form chrome (header, form shell, response panel)
├── style.css       All styles (warm navy + gold + cream)
├── app.js          Form engine + FORM_CONFIG (edit this for new forms)
└── README.md       This file
```

## FORM_CONFIG structure

The config object at the top of `app.js` is fully documented inline. Key fields:

| Field | Purpose |
|---|---|
| `formId` | Unique identifier. Used as the `localStorage` key for draft persistence. Bump the version suffix when you change the schema. |
| `brand`, `title`, `subtitle` | Header content |
| `intro` | Intro paragraph shown above the first section. Supports HTML. |
| `recipientEmail` | Destination for the `mailto:` fallback |
| `emailSubject` | Subject line for `mailto:` submissions |
| `submitLabel` | Text on the submit button |
| `responseTitle`, `responseSubtitle` | Shown in the "thank you" panel after submit |
| `footer` | Small footer credit line. Supports HTML. |
| `visualProposalTable` | Optional. A collapsible reference table you can embed inside any section by setting `includeVisualProposal: true` on that section. |
| `sections` | Array of sections, each with `id`, `title`, `description`, `questions`, and optional `includeVisualProposal`. |

### Question types

**radio** — a simple single-select radio group.

```js
{
  id: "question-id",
  type: "radio",
  label: "Your question here",
  helper: "Optional helper text beneath the label",
  options: [
    { value: "option-1", label: "First option" },
    { value: "option-2", label: "Second option" }
  ]
}
```

**radio-with-comment** — a radio group that reveals a textarea when a specific option is selected. Useful for "Is this correct? (Yes / No — explain)" patterns.

```js
{
  id: "question-id",
  type: "radio-with-comment",
  label: "Your question here",
  interpretation: "An optional italic 'Sage's read' quote shown above the options",
  options: [
    { value: "correct", label: "This is correct" },
    { value: "needs-correction", label: "Needs correction" }
  ],
  commentTrigger: "needs-correction",
  commentLabel: "What's the correct version?",
  commentPlaceholder: "e.g. ..."
}
```

**textarea** — a free-text area.

```js
{
  id: "question-id",
  type: "textarea",
  label: "Your question here",
  helper: "Optional helper text",
  placeholder: "Hint text shown inside the field",
  rows: 3
}
```

## Design philosophy

- **Respondent-first.** The form should feel considerate of the respondent's time — clean layout, optional questions, draft persistence, and multiple return paths so they can reply however is easiest.
- **Zero friction.** No signup, no auth, no third-party service accounts. The file system is the backend.
- **Reusable as a template.** The form engine is generic; only the `FORM_CONFIG` object changes between forms. Forking this repo for a new question set should take 5 minutes.
- **Mobile-primary responsive.** Imaginarium users are mobile-primary, and teammates may open these forms on their phones. All layouts work on small screens.
- **Visual polish matters.** A form that looks cared-for signals respect for the person filling it out.

## Credits

Built by **Sage + Willow** for the Imaginarium team, 2026-04-09.

The form engine is generic — any future question set can reuse it by swapping out the `FORM_CONFIG` object. Think of this as a "zero-backend survey tool you can host yourself in 5 minutes."

## License

MIT — use it, fork it, remix it. Credit appreciated but not required.
