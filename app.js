// Task Manager JS
const form = document.getElementById('add-task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() { localStorage.setItem('tasks', JSON.stringify(tasks)); }
function renderTasks(filter='all') {
  list.innerHTML = '';
  tasks.filter(t => filter==='all' || (filter==='active'? !t.completed : t.completed))
       .forEach((task, i) => {
         const li = document.createElement('li');
         li.textContent = task.text;
         li.className = task.completed ? 'completed' : '';
         li.addEventListener('click', () => {
           task.completed = !task.completed; saveTasks(); renderTasks(filter);
         });
         const delBtn = document.createElement('button');
         delBtn.textContent = 'Delete';
         delBtn.addEventListener('click', e => {
           e.stopPropagation(); tasks.splice(i,1); saveTasks(); renderTasks(filter);
         });
         li.appendChild(delBtn);
         list.appendChild(li);
       });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if(!input.value.trim()) return;
  tasks.push({ text: input.value.trim(), completed:false });
  input.value=''; saveTasks(); renderTasks();
});

document.querySelectorAll('#filters button').forEach(btn => {
  btn.addEventListener('click', () => renderTasks(btn.dataset.filter));
});

renderTasks();
