# Stitch Export Guide

Use this document to map exported Stitch designs into the Next.js app.

## Reference Locations

- Public page UI exports: `docs/design/pubilc-pages-ui-export-designs`
- Dashboard and admin UI exports: `docs/design/dashboard-ui-export-designs`

Each page export may include:

- `screen.png`: visual reference for spacing, hierarchy, color, and layout.
- `code.html`: hard-coded HTML reference that describes the design structure.
- `DESIGN.md`: export-level design notes when available.

## Implementation Rules

- Treat exported HTML as a reference, not production code to paste blindly.
- Rebuild pages with the project component system in `apps/web`.
- Keep public pages aligned with the public UI ownership rules.
- Keep auth, dashboard, admin, and backend-connected pages aligned with system ownership rules.
- Preserve global design tokens from `apps/web/styles/tokens.css`.
