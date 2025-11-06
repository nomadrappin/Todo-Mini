// Todo app state
let todos = [];
let currentFilter = 'all';
let currentPriority = 'medium'; // Default priority

// DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');
const clearCompletedBtn = document.getElementById('clearCompleted');
const filterButtons = document.querySelectorAll('.filter-btn');
const priorityButtons = document.querySelectorAll('.priority-btn');

// Load todos from localStorage
function loadTodos() {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
        todos = JSON.parse(storedTodos);
        // Ensure all todos have priority (for backward compatibility)
        todos = todos.map(todo => ({
            ...todo,
            priority: todo.priority || 'medium'
        }));
    }
    renderTodos();
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

// Add new todo
function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        return;
    }
    
    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        priority: currentPriority
    };
    
    todos.push(todo);
    todoInput.value = '';
    saveTodos();
}

// Set priority for new tasks
function setPriority(priority) {
    currentPriority = priority;
    
    // Update active priority button
    priorityButtons.forEach(btn => {
        if (btn.dataset.priority === priority) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Change priority of existing todo
function changePriority(id, newPriority) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, priority: newPriority } : todo
    );
    saveTodos();
}

// Get priority order for sorting (higher number = higher priority)
function getPriorityOrder(priority) {
    switch(priority) {
        case 'high': return 3;
        case 'medium': return 2;
        case 'low': return 1;
        default: return 2; // Default to medium
    }
}

// Sort todos by priority (high to low)
function sortTodosByPriority(todos) {
    return [...todos].sort((a, b) => {
        const priorityDiff = getPriorityOrder(b.priority) - getPriorityOrder(a.priority);
        if (priorityDiff !== 0) return priorityDiff;
        // If same priority, maintain original order (newer first)
        return b.id - a.id;
    });
}

// Toggle todo completion
function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos();
}

// Delete todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
}

// Clear completed todos
function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
}

// Filter todos
function filterTodos(filter) {
    currentFilter = filter;
    
    // Update active filter button
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTodos();
}

// Get filtered todos
function getFilteredTodos() {
    let filtered = todos;
    switch (currentFilter) {
        case 'active':
            filtered = todos.filter(todo => !todo.completed);
            break;
        case 'completed':
            filtered = todos.filter(todo => todo.completed);
            break;
        default:
            filtered = todos;
    }
    // Sort by priority
    return sortTodosByPriority(filtered);
}

// Render todos
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    if (filteredTodos.length === 0) {
        const emptyMessage = currentFilter === 'all' 
            ? 'No tasks'
            : currentFilter === 'active'
            ? 'No active tasks'
            : 'No completed tasks';
        
        todoList.innerHTML = `
            <li class="empty-state">
                <p>${emptyMessage}</p>
            </li>
        `;
    } else {
        todoList.innerHTML = filteredTodos.map(todo => {
            const priority = todo.priority || 'medium';
            return `
            <li class="todo-item ${todo.completed ? 'completed' : ''} priority-${priority}">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="toggleTodo(${todo.id})"
                >
                <div class="priority-indicator priority-indicator-${priority}"></div>
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                <div class="priority-selector">
                    <select class="priority-select" onchange="changePriority(${todo.id}, this.value)">
                        <option value="high" ${priority === 'high' ? 'selected' : ''}>HIGH</option>
                        <option value="medium" ${priority === 'medium' ? 'selected' : ''}>MED</option>
                        <option value="low" ${priority === 'low' ? 'selected' : ''}>LOW</option>
                    </select>
                </div>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">×</button>
            </li>
        `;
        }).join('');
    }
    
    // Update count
    const activeTodos = todos.filter(todo => !todo.completed).length;
    todoCount.textContent = `${activeTodos}`;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event listeners
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

clearCompletedBtn.addEventListener('click', clearCompleted);

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterTodos(btn.dataset.filter);
    });
});

priorityButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        setPriority(btn.dataset.priority);
    });
});

// Make functions available globally for inline handlers
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;
window.changePriority = changePriority;

// Initialize app
loadTodos();

