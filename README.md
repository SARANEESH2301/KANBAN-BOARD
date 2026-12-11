# kanban-board

A Kanban board built with plain HTML, CSS and JavaScript. Tasks live in an array, and a `render()` function redraws the board from that data.

## Features

- Three columns: To Do, In Progress and Done, each with a live task count
- Add tasks with a title and priority (empty titles are rejected)
- Move tasks left or right between columns
- Delete tasks after a confirmation prompt
- Double-click a task title to edit it
- Sample tasks with a title, priority label and due date
- Colour-coded priorities (High, Medium, Low) using CSS variables
- Responsive layout: columns stack vertically below 700px

## Tech used

- Semantic HTML5
- Vanilla JavaScript (array of objects, `render()`, event delegation)
- CSS Grid and Flexbox
- CSS custom properties (variables)
- Media queries

## Project structure

```
kanban-board/
├── index.html   # Page structure: header, form, three columns, task cards
├── style.css    # Layout, card styling, priority colours, responsive rules
└── script.js    # tasks array, render(), add/move/delete/edit logic
```

## How to run

1. Clone the repository:
   ```
   git clone https://github.com/<your-username>/kanban-board.git
   ```
2. Open the folder and double-click `index.html`, or open it with a local server such as the VS Code Live Server extension.

## Class names (for Week 2 JavaScript)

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

## Roadmap

- [x] Week 1: Static layout with HTML and CSS
- [x] Week 2: Add, move and delete tasks with JavaScript (plus double-click to edit titles)
- [ ] Later: Save to localStorage

## Author

Your Name · [GitHub](https://github.com/<your-username>)
