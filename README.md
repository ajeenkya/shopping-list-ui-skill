# Shopping List UI Skill for OpenClaw

Web UI for the [shopping-list](https://github.com/ajeenkya/shopping-list-skill) skill. Adds a `/shopping` page to the Second Brain portal with full CRUD — view, add, edit, check off, and delete items.

## Install

```bash
clawhub install shopping-list-ui
```

Or visit: [clawhub.ai/skills/shopping-list-ui](https://clawhub.ai/skills/shopping-list-ui)

## Prerequisites

- [Second Brain](https://github.com/ajeenkya) portal running (Next.js)
- `shopping-list` skill installed (`clawhub install shopping-list`)

## What It Does

- **Categorized list view** — items grouped by Produce, Dairy, Meat, Pantry, etc.
- **Inline add/edit form** — name, quantity, unit, category, notes
- **Check off items** — strikethrough styling, toggle on/off
- **Delete items** — remove with one click
- **Shared data** — reads/writes the same JSON files as the CLI shopping-list skill
- **Theme-aware** — uses Second Brain's dark/light theme system

## Files Added to Second Brain

| File | Purpose |
|------|--------|
| `src/lib/shopping.ts` | Data layer — reads/writes shopping-list skill JSON files |
| `src/app/api/shopping/route.ts` | GET list + POST add item |
| `src/app/api/shopping/[id]/route.ts` | PUT edit, DELETE remove, PATCH check-off |
| `src/app/shopping/page.tsx` | Shopping list page with CRUD UI |

Also modifies:
- `src/components/Sidebar.tsx` — adds Shopping nav entry
- `src/components/SFIcon.tsx` — adds cart.fill icon

## How It Works

The UI reads and writes `skills/shopping-list/data/active.json` — the same file used by the conversational shopping-list CLI skill. Changes made in the web UI are immediately visible in chat, and vice versa.

## License

MIT
