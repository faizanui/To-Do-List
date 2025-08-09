const todoForm = document.getElementById('todo-form');
const newTaskInput = document.getElementById('new-task');
const todoList = document.getElementById('todo-list');

// Style controls
const fontFamily = document.getElementById('font-family');
const fontSize = document.getElementById('font-size');
const textColor = document.getElementById('text-color');
const bgColor = document.getElementById('bg-color');
const todoContainer = document.querySelector('.todo-container');

function applyStyles() {
  todoContainer.style.fontFamily = fontFamily.value;
  todoContainer.style.fontSize = fontSize.value + 'px';
  todoContainer.style.color = textColor.value;
  todoContainer.style.backgroundColor = bgColor.value;
}

fontFamily.addEventListener('change', applyStyles);
fontSize.addEventListener('input', applyStyles);
textColor.addEventListener('input', applyStyles);
bgColor.addEventListener('input', applyStyles);

// Initial style application
applyStyles();

// Add new todo
todoForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const taskText = newTaskInput.value.trim();
  if (taskText) {
    addTodoItem(taskText);
    newTaskInput.value = '';
  }
});

function addTodoItem(text) {
  const li = document.createElement('li');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', function() {
    li.classList.toggle('completed', checkbox.checked);
  });
  const span = document.createElement('span');
  span.textContent = text;
  li.appendChild(checkbox);
  li.appendChild(span);
  todoList.appendChild(li);
}
