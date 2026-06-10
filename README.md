# Shopping List UI Skill for OpenClaw

Web UI for the [shopping-list](https://github.com/ajeenkya/shopping-list-skill) skill. Adds a `/shopping` page to the Second Brain portal with full CRUD. View, add, edit, check off, and delete items.

**Status:** experimental. Built when OpenClaw was the daily-driver agent stack (Feb 2026). Public as a reference for layering a web UI over a flat-file conversational skill.

## Install

```bash
clawhub install shopping-list-ui
```

Or visit [clawhub.ai/skills/shopping-list-ui](https://clawhub.ai/skills/shopping-list-ui).

## Prerequisites

- Second Brain portal running (Next.js)
- `shopping-list` skill installed (`clawhub install shopping-list`)

## What it does

- **Categorized list view.** Items grouped by Produce, Dairy, Meat, Pantry, etc.
- **Inline add/edit form.** Name, quantity, unit, category, notes.
- **Check off items.** Strikethrough styling, toggle on/off.
- **Delete items.** Remove with one click.
- **Shared data.** Reads and writes the same JSON files as the CLI shopping-list skill.
- **Theme-aware.** Uses Second Brain's dark/light theme system.

## Files added to Second Brain

| File | Purpose |
|------|--------|
| `src/lib/shopping.ts` | Data layer. Reads and writes shopping-list skill JSON files. |
| `src/app/api/shopping/route.ts` | GET list + POST add item |
| `src/app/api/shopping/[id]/route.ts` | PUT edit, DELETE remove, PATCH check-off |
| `src/app/shopping/page.tsx` | Shopping list page with CRUD UI |

Also modifies:

- `src/components/Sidebar.tsx`: adds Shopping nav entry
- `src/components/SFIcon.tsx`: adds cart.fill icon

## How it works

The UI reads and writes `skills/shopping-list/data/active.json`, the same file used by the conversational shopping-list CLI skill. Changes made in the web UI are immediately visible in chat, and vice versa.

## Tech

Next.js 14 App Router, React, TypeScript. Server-side reads of the skill's JSON data files. No additional database.

## License

MIT

---

Built by [Ajeenkya Bhatalkar](https://ajeenkya.github.io).
