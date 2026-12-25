# Kanban Board

A responsive, accessible Kanban board built with plain HTML, CSS and JavaScript. Drag tasks between columns, or use the buttons and keyboard. Everything is saved in your browser, so your tasks are still there after a refresh.

**Live demo:** https://YOUR-USERNAME.github.io/kanban-board/

![Kanban board screenshot](screenshot.png)

## Features

- Three columns: To Do, In Progress and Done, each with a live task count
- Add tasks with a title and priority (empty titles are rejected)
- **Drag and drop** cards between columns, with the target column highlighted
- **Move buttons** (← →) as a keyboard- and phone-friendly alternative
- Delete tasks after a confirmation prompt
- Double-click a title, or focus it and press Enter, to edit it
- Tasks are saved in `localStorage`
- "Import sample tasks" fetches 5 todos from the JSONPlaceholder API, with a loading state and a friendly error message
- Live search and a priority filter that only change what is shown, never the saved data
- "Clear board" button with a confirmation prompt
- Responsive layout: columns stack on screens narrower than 700px

## Accessibility

- Every action works without a mouse: Tab to a card's buttons and press Enter or Space
- Clear focus outlines on all interactive elements
- Keyboard focus stays on the moved card's button after a move
- Moves, deletes and import results are announced through an `aria-live` status message
- Larger tap targets on touch screens

Native HTML drag and drop does not work on most phones, so on a phone use the ← → buttons.

## Tech used

- Semantic HTML5
- CSS Grid, Flexbox, CSS variables and media queries
- Vanilla JavaScript: array of objects as the single source of truth, a `render()` function, event delegation
- HTML Drag and Drop API
- Web Storage API (`localStorage`, `JSON.stringify` / `JSON.parse`)
- Fetch API with `async`/`await` and `try`/`catch`

## Project structure

```
kanban-board/
├── index.html   # Page structure: header, form, toolbar, three columns
├── style.css    # Layout, cards, priority colours, drag highlight, responsive rules
├── script.js    # tasks array, render(), storage, import, search, filter, drag and drop
└── README.md
```

## How to run

1. Clone the repository:
   ```
   git clone https://github.com/YOUR-USERNAME/kanban-board.git
   ```
2. Open `index.html` in your browser, or serve the folder with a tool such as the VS Code Live Server extension.

No build step or dependencies are needed.

## Data and storage

Tasks are stored under the `kanban-tasks` key as a JSON array of `{ id, title, priority, status, due? }`. You can inspect them in DevTools under Application → Local Storage. Sample tasks come from `https://jsonplaceholder.typicode.com/todos?_limit=5`.

## Deployment

The site is static and is hosted with GitHub Pages from the `main` branch (Settings → Pages → Deploy from a branch → `main` / root).

## Roadmap

- [x] Week 1: Static layout with HTML and CSS
- [x] Week 2: Add, move, delete and edit tasks with JavaScript
- [x] Week 3: localStorage, API import, search, priority filter, clear board
- [x] Week 4: Drag and drop, accessibility, responsive layout, deployment
- [ ] Ideas: due dates on new tasks, touch drag and drop, dark mode

## Author

YOUR NAME · [GitHub](https://github.com/YOUR-USERNAME)
