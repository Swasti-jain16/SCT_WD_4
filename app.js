// Utility to get tasks from localStorage
function getTasks() {
  return JSON.parse(localStorage.getItem('tasks') || '[]');
}

// Utility to save tasks to localStorage
function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render all tasks
function renderTasks() {
  const tasks = getTasks();
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';
  tasks.sort((a, b) => new Date(a.datetime || 0) - new Date(b.datetime || 0));
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.innerHTML = `
      <div class="task-details">
        <span class="task-title">${task.title}</span>
        ${task.desc ? `<div>${task.desc}</div>` : ''}
        ${task.datetime ? `<div class="task-date">${new Date(task.datetime).toLocaleString()}</div>` : ''}
      </div>
      <div class="task-actions">
        <button class="complete">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;
    // Actions
    li.querySelector('.complete').onclick = () => toggleComplete(idx);
    li.querySelector('.edit').onclick = () => editTask(idx);
    li.querySelector('.delete').onclick = () => deleteTask(idx);
    taskList.appendChild(li);
  });
}

// Add new task
document.getElementById('task-form').onsubmit = function(e) {
  e.preventDefault();
  const title = document.getElementById('task-title').value.trim();
  const desc = document.getElementById('task-desc').value.trim();
  const datetime = document.getElementById('task-datetime').value;
  if (!title) return alert('Please add a title!');
  const tasks = getTasks();
  tasks.push({ title, desc, datetime, completed: false });
  saveTasks(tasks);
  this.reset();
  renderTasks();
};

// Toggle completed
function toggleComplete(idx) {
  const tasks = getTasks();
  tasks[idx].completed = !tasks[idx].completed;
  saveTasks(tasks);
  renderTasks();
}

// Delete task
function deleteTask(idx) {
  if (!confirm('Delete this task?')) return;
  const tasks = getTasks();
  tasks.splice(idx, 1);
  saveTasks(tasks);
  renderTasks();
}

// Edit task
function editTask(idx) {
  const tasks = getTasks();
  const task = tasks[idx];
  const title = prompt('Edit task title:', task.title);
  if (title === null) return;
  const desc = prompt('Edit description (optional):', task.desc || '');
  if (desc === null) return;
  const datetime = prompt('Edit date/time (YYYY-MM-DDTHH:MM):', task.datetime || '');
  if (title.trim()) {
    tasks[idx] = { ...task, title: title.trim(), desc: desc.trim(), datetime: datetime.trim() };
    saveTasks(tasks);
    renderTasks();
  }
}

// Initial render
renderTasks();