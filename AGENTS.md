# AGENTS.md

Guidance for coding agents working in this repository.

## Project Shape

- This project is a React/Vite single-page app.
- Source code lives in `src/`.
- Public PWA assets live in `public/`.
- Public images must live in `public/assets/`.
- Keep changes scoped unless the user asks for a broader restructure.
- Firebase Hosting serves the production build from `dist/`.

## Development

- Install dependencies with `npm install`.
- Run development with `npm run dev`.
- Build with `npm run build`.
- Preview the production build with `npm run preview`.
- Deploy with `npm run deploy`.
- Do not commit generated directories such as `dist`, `.firebase`, or `node_modules`.

## Editing Guidelines

- Match the existing React component and hook structure.
- Keep UI components in `src/components`.
- Keep game data in `src/data`.
- Keep stateful game logic in `src/hooks`.
- Keep storage and pure helpers in `src/utils`.
- Use semantic HTML where practical.
- Prefer small, targeted fixes over broad rewrites.
- Keep user-visible text in Spanish unless the user requests another language.

## Verification

- Run `npm run build` after code changes.
- For visual or interaction changes, verify the page loads and the edited workflow works in a browser.
- For deploy-related changes, run `firebase deploy --only hosting --dry-run`.
- For docs-only changes, review the affected Markdown manually for formatting and spelling.
