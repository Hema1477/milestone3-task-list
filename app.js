const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');
const empty = document.getElementById('empty');

let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter(item => typeof item === 'string');
  }
} catch (error) {
  tasks = [];
}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement('li');
    const taskText = document.createElement('span');
    taskText.textContent = task;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete ${task}`);
    deleteButton.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = 'Task deleted.';
    });

    row.append(taskText, deleteButton);
    list.append(row);
  });

  empty.hidden = tasks.length > 0;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    message.textContent = 'Please enter a task before adding.';
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  message.textContent = 'Task added and saved.';
  input.focus();
});

render();
