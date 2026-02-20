document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const noTaskMessage = document.getElementById('no-task');
    const deleteAllBtn = document.getElementById('delete-all-btn');
    const filterChips = document.querySelectorAll('.filter-chip');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all'; // all, completed, pending

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function renderTodos() {
        todoList.innerHTML = '';

        const filteredTodos = todos.filter(todo => {
            if (currentFilter === 'completed') return todo.completed;
            if (currentFilter === 'pending') return !todo.completed;
            return true;
        });

        if (filteredTodos.length === 0) {
            noTaskMessage.style.display = 'block';
            noTaskMessage.textContent = todos.length === 0 ? 'No task found' : `No ${currentFilter} tasks`;
        } else {
            noTaskMessage.style.display = 'none';
        }

        filteredTodos.forEach((todo, index) => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td class="task-text ${todo.completed ? 'completed' : ''}">${todo.text}</td>
                <td>${todo.date}</td>
                <td>
                    <span class="status-badge ${todo.completed ? 'status-completed' : 'status-pending'}">
                        ${todo.completed ? 'Completed' : 'Pending'}
                    </span>
                </td>
                <td>
                    <button class="btn-icon btn-toggle" onclick="toggleTodo(${todo.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteTodo(${todo.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                </td>
            `;
            todoList.appendChild(tr);
        });
    }

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newTodo = {
            id: Date.now(),
            text: todoInput.value,
            date: dateInput.value,
            completed: false
        };

        todos.push(newTodo);
        saveTodos();
        renderTodos();
        todoForm.reset();
    });

    window.toggleTodo = (id) => {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        saveTodos();
        renderTodos();
    };

    window.deleteTodo = (id) => {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos();
    };

    deleteAllBtn.addEventListener('click', () => {
        if (todos.length > 0 && confirm('Are you sure you want to delete all tasks?')) {
            todos = [];
            saveTodos();
            renderTodos();
        }
    });

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            currentFilter = chip.getAttribute('data-filter');

            // Update active state
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            renderTodos();
        });
    });

    renderTodos();
});
