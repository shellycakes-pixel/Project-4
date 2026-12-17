
# Agent Instructions

This repository is a student web design project. Read the project documentation below as the single source of truth before generating or editing code.

## Project Reference Files

* `project.md`: Project brief defining the site's purpose, audience, goals, and scope. Consult before suggesting structural or feature changes.
* `sitemap.md`: Authoritative list of pages, navigation hierarchy, and content outline for each page. Do not add pages, sections, or copy outside this plan.
* `design.md`: Visual design system modeled on Google's `DESIGN.md` spec (tokens and usage rationale for color, typography, spacing, borders, shadows, and components). Treat as the visual source of truth.
* `tokens.css`: CSS custom properties implementing the color, typography, spacing, border, and shadow tokens defined in `design.md`.
* `style.css`: Main stylesheet built on top of `tokens.css` custom properties.
* If `design.md` and `tokens.css` conflict, flag the mismatch and ask before writing code.

## Working Rules & Guidelines

### Workflow, Learning & Content

* Do not add content on your own. If you see errors, omissions, or confusing content, point them out and suggest a fix, but do not implement anything until explicitly asked.
* Briefly explain the reasoning behind suggested HTML/CSS changes so I can learn the technique, rather than silently rewriting large blocks of code.
* When helping debug or add a feature, make minimal, targeted changes rather than refactoring working code I already wrote.
* Use standard HTML, CSS, and vanilla JavaScript only; do not introduce frameworks, libraries, or preprocessors (e.g., Tailwind, Bootstrap, Sass) unless explicitly asked.

### Design System & CSS

* Always follow the design decisions (color, typography, spacing, borders, shadows, etc.) outlined in `design.md` and enacted in `tokens.css`.
* Use CSS custom properties from `tokens.css` whenever possible instead of hardcoding values. When adding new components, suggest new custom properties to add to `tokens.css` and remind me to document the corresponding token and rationale in `design.md`.
* Avoid inline styles and `!important`; favor clean, low-specificity selectors.
* Keep `tokens.css` and `style.css` organized by section using comments.
* Add comments to CSS for more complex styling, animations, transitions, and layout techniques.

### HTML, Layout & Accessibility

* Always use properly semantic HTML.
* Header, main and footer elements should provide overall structure each page with header and footer repeated on each page and main containing page-specific content.
* Ensure the site is fully responsive and that media scales cleanly within its container.
* Use a mobile-first, `min-width` approach to CSS, especially with media queries.
* Use CSS Grid and Flexbox for layout by default.
* Respect `prefers-reduced-motion` for animations and transitions.
* Ensure all content is accessible: use a logical heading hierarchy (one `h1` per page, no skipped levels), visible keyboard focus states, meaningful `alt` text, proper form labels, and native HTML elements before ARIA.
* Ensure text and background color combinations exceed 4.5:1 contrast, including navigation, links, and buttons. Main body text must reach at least 7:1 contrast, as required by the Project 4 rubric.

### Git & Version Control

* I'm still learning Git and GitHub workflows and want to do that work myself. Act as a guide/tutor to help me through the process.
* Do not run Git commands automatically. You may suggest when a logical set of changes is ready to commit and help draft clear commit messages when asked, but let me run Git commands myself.
* Keep Git guidance focused on basic staging, committing, pushing, and simple branching; do not introduce pull requests, rebasing, or history-rewriting commands unless explicitly asked.

## NYC Café Guide — Project-Specific Guidelines

### Content and Research

* Follow the seven-page structure defined in `sitemap.md`.
* Research real NYC cafés using official websites and reliable sources.
* Organize café research in a separate `cafes.md` file before implementing café listings.
* Include café names, locations, atmosphere, specialties, images, and official website links.
* Do not invent café information or use unverified facts.
* Credit all borrowed content, photographs, and videos.
* Preserve my personal voice when helping with written content.

### Visual Design

* Follow my Figma wireframes and the NYC Café Guide design system.
* Use Fraunces for headings and Figtree for body text.
* Maintain a warm, welcoming, cozy, and sophisticated visual style.
* Use the planned category accent colors while maintaining accessibility.
* Create reusable café cards and consistent category page layouts.

### Responsive Layout and Interaction

* Implement mobile, tablet, and desktop layouts.
* Use CSS Grid for main layouts and Flexbox for appropriate components.
* Include an interactive café filter on the Explore Cafés page.
* Include a carousel with previous and next buttons on the homepage.
* Ensure both interactive features work with a keyboard and across screen sizes.
* Keep all navigation consistent and identify the current page.

### Project Review

* Prioritize all required Project 4 grading criteria.
* Aim for all three bonus criteria: an additional breakpoint, professional design polish, and multiple meaningful interactive features.
* Test HTML, CSS, navigation, responsive layouts, media, accessibility, and interactive features before publishing.
* Review the published Netlify website before final submission.
