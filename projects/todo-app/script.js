// ── State ────────────────────────────────────────────────
let tasks  = JSON.parse(localStorage.getItem('cm_tasks') || '[]');
let filter = 'all';

// ── Persistence ──────────────────────────────────────────
function save() {
  localStorage.setItem('cm_tasks', JSON.stringify(tasks));
}

// ── Add a task ───────────────────────────────────────────
function addTask() {
  const input = document.getElementById('taskInput');
  const text  = input.value.trim();
  if (!text) return;

  tasks.unshift({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  render();
}

// ── Toggle complete ──────────────────────────────────────
function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  save();
  render();
}

// ── Delete one task ──────────────────────────────────────
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

// ── Clear all completed tasks ────────────────────────────
function clearCompleted() {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
}

// ── Filter buttons ───────────────────────────────────────
function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

// ── Render the visible task list ─────────────────────────
function render() {
  const list = document.getElementById('taskList');

  const visible = tasks.filter(t => {
    if (filter === 'all')    return true;
    if (filter === 'done')   return t.done;
    if (filter === 'active') return !t.done;
  });

  if (visible.length === 0) {
    list.innerHTML = `
      <div class="empty">
        <i class="fas fa-clipboard" style="font-size:2rem;margin-bottom:.5rem;display:block;opacity:.3"></i>
        No tasks here!
      </div>`;
  } else {
    list.innerHTML = visible.map(t => `
      <div class="task-item ${t.done ? 'done' : ''}">
        <div class="task-check" onclick="toggleTask(${t.id})">
          <i class="fas fa-check"></i>
        </div>
        <span class="task-text">${escHtml(t.text)}</span>
        <button class="delete-btn" onclick="deleteTask(${t.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');
  }

  const remaining = tasks.filter(t => !t.done).length;
  document.getElementById('statsText').textContent =
    `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

// ── Escape HTML to prevent XSS ───────────────────────────
function escHtml(s) {
  return s
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

// ── Enter key on input ───────────────────────────────────
document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ── Initial render ───────────────────────────────────────
render();
