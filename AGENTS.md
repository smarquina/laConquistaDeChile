# AGENTS.md

Guidance for coding agents working in this repository.

## Project Shape

- This project is currently a single-page HTML app in `LaConquistaDeChile_V4.html`.
- Keep changes scoped unless the user asks for a broader restructure.
- Prefer preserving the existing no-build setup. Do not introduce package managers, bundlers, frameworks, or generated project scaffolding unless they are clearly needed for the requested task.

## Development

- The app can be inspected by opening `LaConquistaDeChile_V4.html` directly in a browser.
- If a local server is needed for browser testing, use a simple static server from the project root.
- Avoid creating generated output directories such as `dist`, `build`, or dependency folders unless explicitly requested.

## Editing Guidelines

- Match the style already present in the HTML file.
- Keep CSS, HTML, and JavaScript changes cohesive and easy to review.
- Use semantic HTML where practical.
- Prefer small, targeted fixes over broad rewrites.
- Keep user-visible text in Spanish unless the user requests another language.

## Verification

- For visual or interaction changes, verify the page loads and the edited workflow works in a browser.
- For content-only changes, review the affected section manually for formatting and spelling.

