// ---------- Constants ----------
const STATUSES = ['todo', 'doing', 'done'];
const STORAGE_KEY = 'kanban-tasks';
const IMPORT_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=5';
const IMPORT_TIMEOUT_MS = 10000;

// ---------- DOM references ----------
const board = document.querySelector('.board');
const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-input');
const prioritySelect = document.querySelector('#priority-select');
const searchInput = document.querySelector('#search-input');
const filterPriority = document.querySelector('#filter-priority');
const importButton = document.querySelector('#import-button');
const clearButton = document.querySelector('#clear-button');
const statusMessage = document.querySelector('#status-message');

// ---------- Persistence ----------
function isValidTask(task) {
  return (
    task !== null &&
    typeof task === 'object' &&
    typeof task.title === 'string' &&
    STATUSES.includes(task.status) &&
    ['low', 'medium', 'high'].includes(task.priority) &&
    task.id !== undefined
  );
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(isValidTask) : [];
  } catch (error) {
    console.warn('Could not load saved tasks:', error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn('Could not save tasks:', error);
    showStatus('Your changes could not be saved in this browser.', 'error');
  }
}

// ---------- Data (single source of truth) ----------
let tasks = loadTasks();
let searchTerm = '';
let priorityFilter = 'all';
let lastId = 0;

// Unique ids even when several tasks are created in the same millisecond
function nextId() {
  lastId = Math.max(Date.now(), lastId + 1);
  return lastId;
}

// ---------- Helpers ----------
function capitalise(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatDate(isoDate) {
  const date = new Date(isoDate + 'T00:00:00');
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function showStatus(message, type = 'info') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message status-${type}`;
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
  card.draggable = true;

  const title = document.createElement('h3');
  title.className = 'task-title';
  title.dataset.id = task.id;
  title.title = 'Double-click (or press Enter) to edit';
  title.tabIndex = 0;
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

// A task is visible if it matches both the search text and the priority filter.
// Filtering only affects what is drawn; the tasks array is never changed.
function matchesFilters(task) {
  const matchesSearch = task.title.toLowerCase().includes(searchTerm);
  const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
  return matchesSearch && matchesPriority;
}

// ---------- Render: rebuild the board from the tasks array ----------
function render() {
  const isFiltering = searchTerm !== '' || priorityFilter !== 'all';

  STATUSES.forEach((status) => {
    const column = board.querySelector(`.column[data-status="${status}"]`);
    const list = column.querySelector('.task-list');
    const count = column.querySelector('.column-count');

    list.innerHTML = '';
    const visibleTasks = tasks.filter((task) => task.status === status && matchesFilters(task));
    visibleTasks.forEach((task) => list.appendChild(createCard(task)));

    if (visibleTasks.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-message';
      empty.textContent = isFiltering ? 'No matching tasks' : 'No tasks yet';
      list.appendChild(empty);
    }

    count.textContent = `(${visibleTasks.length})`;
  });

  clearButton.disabled = tasks.length === 0;
}

// Every change to the data goes through here: save, then redraw
function commit() {
  saveTasks();
  render();
}

// ---------- Actions ----------
function addTask(title, priority) {
  tasks.push({ id: nextId(), title, priority, status: 'todo' });
  commit();
}

const STATUS_LABELS = { todo: 'To Do', doing: 'In Progress', done: 'Done' };

// Put a task into a column (used by the move buttons and by drag and drop)
function setTaskStatus(id, newStatus) {
  const task = tasks.find((t) => t.id === id);
  if (!task || !STATUSES.includes(newStatus) || task.status === newStatus) return false;
  task.status = newStatus;
  commit();
  showStatus(`Moved "${task.title}" to ${STATUS_LABELS[newStatus]}.`, 'info');
  return true;
}

// render() rebuilds the buttons, so give keyboard focus back to the moved card
function refocusMoveButton(id, preferredAction) {
  const card = board.querySelector(`.task-card[data-id="${id}"]`);
  if (!card) return;
  const other = preferredAction === 'move-left' ? 'move-right' : 'move-left';
  const preferred = card.querySelector(`[data-action="${preferredAction}"]`);
  const fallback = card.querySelector(`[data-action="${other}"]`);
  const target = preferred && !preferred.disabled ? preferred : fallback;
  if (target) target.focus();
}

function moveTask(id, direction) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  const newIndex = STATUSES.indexOf(task.status) + direction;
  if (newIndex < 0 || newIndex >= STATUSES.length) return;
  setTaskStatus(id, STATUSES[newIndex]);
  refocusMoveButton(id, direction < 0 ? 'move-left' : 'move-right');
}

function deleteTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  if (confirm(`Delete "${task.title}"?`)) {
    tasks = tasks.filter((t) => t.id !== id);
    commit();
    showStatus(`Deleted "${task.title}".`, 'info');
    titleInput.focus(); // the focused button no longer exists
  }
}

function clearBoard() {
  if (tasks.length === 0) return;
  if (confirm(`Delete all ${tasks.length} tasks? This cannot be undone.`)) {
    tasks = [];
    commit();
    showStatus('Board cleared.', 'info');
  }
}

// Convert one item from the API into our task shape
function apiItemToTask(item) {
  return {
    id: nextId(),
    title: String(item.title),
    priority: 'medium',
    status: item.completed ? 'done' : 'todo'
  };
}

async function importSampleTasks() {
  importButton.disabled = true;
  importButton.textContent = 'Importing...';
  showStatus('Importing sample tasks...', 'info');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), IMPORT_TIMEOUT_MS);

  try {
    const response = await fetch(IMPORT_URL, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const items = await response.json();
    if (!Array.isArray(items)) {
      throw new Error('Unexpected data format');
    }

    const imported = items.map(apiItemToTask);
    tasks.push(...imported);
    commit();
    showStatus(`Imported ${imported.length} sample tasks.`, 'success');
  } catch (error) {
    console.error('Import failed:', error);
    showStatus(
      'Sorry, we could not import the sample tasks. Please check your internet connection and try again.',
      'error'
    );
  } finally {
    clearTimeout(timeoutId);
    importButton.disabled = false;
    importButton.textContent = 'Import sample tasks';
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

// Edit a title in place (double-click, or press Enter on a focused title)
function startEdit(title) {
  const id = Number(title.dataset.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const card = title.closest('.task-card');
  card.draggable = false; // lets the text be selected inside the input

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
    if (save && newTitle !== '' && newTitle !== task.title) {
      task.title = newTitle;
      commit();
    } else {
      render();
    }
    const newTitleElement = board.querySelector(`.task-title[data-id="${id}"]`);
    if (newTitleElement && document.activeElement === document.body) newTitleElement.focus();
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') finish(true);
    if (e.key === 'Escape') finish(false);
  });
  input.addEventListener('blur', () => finish(true));
}

board.addEventListener('dblclick', (event) => {
  const title = event.target.closest('.task-title');
  if (title) startEdit(title);
});

board.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.matches('.task-title')) {
    event.preventDefault();
    startEdit(event.target);
  }
});

// ---------- Drag and drop ----------
board.addEventListener('dragstart', (event) => {
  const card = event.target.closest('.task-card');
  if (!card) return;
  event.dataTransfer.setData('text/plain', card.dataset.id);
  event.dataTransfer.effectAllowed = 'move';
  card.classList.add('dragging');
});

board.addEventListener('dragend', (event) => {
  const card = event.target.closest('.task-card');
  if (card) card.classList.remove('dragging');
  clearDropHighlights();
});

// Without preventDefault() in dragover, the browser never fires "drop"
board.addEventListener('dragover', (event) => {
  const column = event.target.closest('.column');
  if (!column) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  column.classList.add('drag-over');
});

board.addEventListener('dragleave', (event) => {
  const column = event.target.closest('.column');
  if (!column) return;
  // dragleave also fires when moving over a child element; ignore that case
  if (column.contains(event.relatedTarget)) return;
  column.classList.remove('drag-over');
});

board.addEventListener('drop', (event) => {
  const column = event.target.closest('.column');
  if (!column) return;
  event.preventDefault();
  clearDropHighlights();

  // Only accept a drop that carries one of our task ids (ignore text or files dragged in)
  const raw = event.dataTransfer.getData('text/plain');
  if (!/^\d+$/.test(raw)) return;
  setTaskStatus(Number(raw), column.dataset.status);
});

function clearDropHighlights() {
  board.querySelectorAll('.column.drag-over').forEach((c) => c.classList.remove('drag-over'));
}

// Live search and priority filter (display only, nothing is saved)
searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  render();
});

filterPriority.addEventListener('change', () => {
  priorityFilter = filterPriority.value;
  render();
});

importButton.addEventListener('click', importSampleTasks);
clearButton.addEventListener('click', clearBoard);

// ---------- Start ----------
render();
