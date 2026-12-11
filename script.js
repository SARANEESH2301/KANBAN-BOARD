// ---------- Data (single source of truth) ----------
const STATUSES = ['todo', 'doing', 'done'];

let tasks = [
  { id: 1, title: 'Design the login screen', priority: 'high',   status: 'todo',  due: '2026-12-12' },
  { id: 2, title: 'Write project README',    priority: 'low',    status: 'todo',  due: '2026-12-20' },
  { id: 3, title: 'Plan database tables',    priority: 'medium', status: 'todo',  due: '2026-12-15' },
  { id: 4, title: 'Build navigation bar',    priority: 'medium', status: 'doing', due: '2026-12-10' },
  { id: 5, title: 'Fix mobile layout bug',   priority: 'high',   status: 'doing', due: '2026-12-09' },
  { id: 6, title: 'Set up Git repository',   priority: 'low',    status: 'done',  due: '2026-12-05' }
];

// ---------- DOM references ----------
const board = document.querySelector('.board');
const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-input');
const prioritySelect = document.querySelector('#priority-select');

// ---------- Helpers ----------
function capitalise(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatDate(isoDate) {
  const date = new Date(isoDate + 'T00:00:00');
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function createButton(action, label, text, id, extraClass = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `card-button ${extraClass}`.trim();
  button.dataset.action = action;
  button.dataset.id = id;
  button.setAttribute('aria-label', label);
  button.title = label;
  button.textContent = text;
  return button;
}

// Build one card with DOM methods (textContent keeps user text safe)
function createCard(task) {
  const index = STATUSES.indexOf(task.status);

  const card = document.createElement('article');
  card.className = 'task-card';
  card.dataset.id = task.id;

  const title = document.createElement('h3');
  title.className = 'task-title';
  title.dataset.id = task.id;
  title.title = 'Double-click to edit';
  title.textContent = task.title;

  const meta = document.createElement('div');
  meta.className = 'task-meta';

  const priority = document.createElement('span');
  priority.className = `priority priority-${task.priority}`;
  priority.textContent = capitalise(task.priority);
  meta.appendChild(priority);

  if (task.due) {
    const due = document.createElement('time');
    due.className = 'task-due';
    due.dateTime = task.due;
    due.textContent = 'Due ' + formatDate(task.due);
    meta.appendChild(due);
  }

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const left = createButton('move-left', 'Move left', '←', task.id);
  left.disabled = index === 0;
  const right = createButton('move-right', 'Move right', '→', task.id);
  right.disabled = index === STATUSES.length - 1;
  const del = createButton('delete', 'Delete task', 'Delete', task.id, 'card-button-delete');

  actions.append(left, right, del);
  card.append(title, meta, actions);
  return card;
}

// ---------- Render: rebuild the board from the tasks array ----------
function render() {
  STATUSES.forEach((status) => {
    const column = board.querySelector(`.column[data-status="${status}"]`);
    const list = column.querySelector('.task-list');
    const count = column.querySelector('.column-count');

    list.innerHTML = '';
    const columnTasks = tasks.filter((task) => task.status === status);
    columnTasks.forEach((task) => list.appendChild(createCard(task)));

    count.textContent = `(${columnTasks.length})`;
  });
}

// ---------- Actions (change data, then render) ----------
function addTask(title, priority) {
  tasks.push({ id: Date.now(), title, priority, status: 'todo' });
  render();
}

function moveTask(id, direction) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  const newIndex = STATUSES.indexOf(task.status) + direction;
  if (newIndex < 0 || newIndex >= STATUSES.length) return;
  task.status = STATUSES[newIndex];
  render();
}

function deleteTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  if (confirm(`Delete "${task.title}"?`)) {
    tasks = tasks.filter((t) => t.id !== id);
    render();
  }
}

// ---------- Events ----------
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (title === '') {
    titleInput.focus();
    return;
  }
  addTask(title, prioritySelect.value);
  form.reset();
  prioritySelect.value = 'medium';
  titleInput.focus();
});

// Event delegation: one click listener for every card button
board.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const id = Number(button.dataset.id);
  switch (button.dataset.action) {
    case 'move-left':  moveTask(id, -1); break;
    case 'move-right': moveTask(id, 1);  break;
    case 'delete':     deleteTask(id);   break;
  }
});

// Stretch goal: double-click a title to edit it
board.addEventListener('dblclick', (event) => {
  const title = event.target.closest('.task-title');
  if (!title) return;

  const id = Number(title.dataset.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'task-edit-input';
  input.value = task.title;
  input.setAttribute('aria-label', 'Edit task title');
  title.replaceWith(input);
  input.focus();
  input.select();

  let finished = false;
  function finish(save) {
    if (finished) return;
    finished = true;
    const newTitle = input.value.trim();
    if (save && newTitle !== '') task.title = newTitle;
    render();
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') finish(true);
    if (e.key === 'Escape') finish(false);
  });
  input.addEventListener('blur', () => finish(true));
});

// ---------- Start ----------
render();
