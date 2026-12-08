# kanban-board

A static Kanban board layout built with plain HTML and CSS. This is Week 1 of a multi-week project: the structure and styling come first, and JavaScript for adding and moving tasks comes next.

## Features

- Three columns: To Do, In Progress and Done, each with a task count
- Six sample task cards with a title, priority label and due date
- Colour-coded priorities (High, Medium, Low) using CSS variables
- "Add task" form in the header (not functional yet)
- Responsive layout: columns stack vertically below 700px

## Tech used

- Semantic HTML5
- CSS Grid and Flexbox
- CSS custom properties (variables)
- Media queries

## Project structure

```
kanban-board/
├── index.html   # Page structure: header, form, three columns, task cards
├── style.css    # Layout, card styling, priority colours, responsive rules
└── script.js    # Empty for now, used in Week 2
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
- [ ] Week 2: Add tasks with JavaScript and update column counts
- [ ] Later: Move tasks between columns, save to localStorage

## Author

Your Name · [GitHub](https://github.com/<your-username>)
