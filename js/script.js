const btnAddList = document.getElementById('btnAddList');
const modalAdd = document.getElementById('modalAdd');
const closeModal = document.getElementById('closeModal');
const saveTodoBtn = document.getElementById('saveTodoBtn');
const newTodoInput = document.getElementById('newTodoInput');
const todoList = document.getElementById('todoList');

function openModal() {
  modalAdd.style.display = 'block';
  newTodoInput.focus();
}

function closeModalFunc() {
  modalAdd.style.display = 'none';
  newTodoInput.value = '';
}

function addTodo() {
  const todoText = newTodoInput.value.trim();
  if (todoText === '') {
    alert('Tulis kegiatan terlebih dahulu!');
    return;
  }

  const li = document.createElement('li');
  li.className = 'todo-item';
  li.textContent = todoText;

  const doneBtn = document.createElement('button');
  doneBtn.textContent = 'Selesai';
  doneBtn.className = 'btn-done';
  doneBtn.onclick = function () {
    li.classList.toggle('done');
  };

  const btnContainer = document.createElement('div');
  btnContainer.className = 'todo-actions';
  btnContainer.appendChild(doneBtn);
  btnContainer.appendChild(deleteBtn);

  li.appendChild(btnContainer);
  todoList.appendChild(li);

  closeModalFunc();
}

btnAddList.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalFunc);
saveTodoBtn.addEventListener('click', addTodo);

window.addEventListener('click', (e) => {
  if (e.target === modalAdd) closeModalFunc();
});
