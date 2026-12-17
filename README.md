# kanban-board

A Kanban board built with plain HTML, CSS and JavaScript. Tasks live in an array, a `render()` function redraws the board from that data, and `localStorage` keeps your tasks after a refresh.

## Features

- Three columns: To Do, In Progress and Done, each with a live task count
- Add tasks with a title and priority (empty titles are rejected)
- Move tasks left or right between columns
- Delete tasks after a confirmation prompt
- Double-click a task title to edit it
- Tasks are saved in `localStorage`, so they survive a page refresh
- "Import sample tasks" button that fetches 5 todos from the JSONPlaceholder API, with a loading state and a friendly error message
- Live search (case-insensitive) and a priority filter that only change what is shown, never the saved data
- "Clear board" button with a confirmation prompt
- Sample tasks with a title, priority label and due date
- Colour-coded priorities (High, Medium, Low) using CSS variables
- Responsive layout: columns stack vertically below 700px

## Tech used

- Semantic HTML5
- Vanilla JavaScript (array of objects, `render()`, event delegation)
- Web Storage API (`localStorage`, `JSON.stringify` / `JSON.parse`)
- Fetch API with `async`/`await` and `try`/`catch`
- CSS Grid and Flexbox
- CSS custom properties (variables)
- Media queries

## Project structure

```
kanban-board/
├── index.html   # Page structure: header, form, three columns, task cards
├── style.css    # Layout, card styling, priority colours, responsive rules
└── script.js    # tasks array, render(), storage, import, search and filter logic
```

## How to run

1. Clone the repository:
   ```
   git clone https://github.com/<your-username>/kanban-board.git
   ```
2. Open the folder and double-click `index.html`, or open it with a local server such as the VS Code Live Server extension.

## Class names

| Class | Purpose |
| --- | --- |
| `.board` | Grid container for the three columns |
| `.column` | One column (To Do, In Progress or Done) |
| `.column-count` | Task count shown in the column heading |
| `.task-list` | Holds the cards inside a column |
| `.task-card` | A single task |
| `.task-title` | Task name |
| `.priority`, `.priority-high`, `.priority-medium`, `.priority-low` | Priority label and its colour |
| `.task-due` | Due date |
| `.toolbar` | Search, priority filter, import and clear buttons |
| `.status-message` | Loading, success and error messages |

## Roadmap

- [x] Week 1: Static layout with HTML and CSS
- [x] Week 2: Add, move and delete tasks with JavaScript (plus double-click to edit titles)
- [x] Week 3: Save to localStorage, import sample tasks from an API, live search (plus clear board and priority filter)
- [ ] Later: Drag and drop, due dates on new tasks

## Author

Your Name · [GitHub](https://github.com/<your-username>)

## Data and storage

Tasks are stored under the `kanban-tasks` key as a JSON array of `{ id, title, priority, status, due? }`. You can inspect them in DevTools under Application → Local Storage. Sample tasks come from `https://jsonplaceholder.typicode.com/todos?_limit=5`.
