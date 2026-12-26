const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const count = document.querySelector('#task-count');
const empty = document.querySelector('#empty-state');
const clearCompleted = document.querySelector('#clear-completed');

let tasks = JSON.parse(localStorage.getItem('studentTasks') || '[]');

function save() {
  localStorage.setItem('studentTasks', JSON.stringify(tasks));
}

function render() {
  list.innerHTML = '';
  tasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task${task.completed ? ' done' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark ${task.text} complete`);
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      save();
      render();
    });

    const label = document.createElement('span');
    label.textContent = task.text;

    const remove = document.createElement('button');
    remove.className = 'delete';
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      save();
      render();
    });

    item.append(checkbox, label, remove);
    list.append(item);
  });

  const remaining = tasks.filter(task => !task.completed).length;
  count.textContent = `${remaining} task${remaining === 1 ? '' : 's'} left`;
  empty.hidden = tasks.length > 0;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.unshift({ id: crypto.randomUUID(), text, completed: false });
  input.value = '';
  save();
  render();
  input.focus();
});

clearCompleted.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  save();
  render();
});

render();
