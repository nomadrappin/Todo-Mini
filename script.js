// Todo app state
let todos = [];
let workSessions = [];
let currentFilter = 'all';
let currentPriority = 'medium'; // Default priority
let currentSessionId = null; // null = no session filter

// DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');
const clearCompletedBtn = document.getElementById('clearCompleted');
const filterButtons = document.querySelectorAll('.filter-btn');
const priorityButtons = document.querySelectorAll('.priority-btn');
const sessionInput = document.getElementById('sessionInput');
const createSessionBtn = document.getElementById('createSessionBtn');
const sessionList = document.getElementById('sessionList');

// Load todos from localStorage
function loadTodos() {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
        todos = JSON.parse(storedTodos);
        // Ensure all todos have priority (for backward compatibility)
        todos = todos.map(todo => ({
            ...todo,
            priority: todo.priority || 'medium',
            sessionId: todo.sessionId || null
        }));
    }
    renderTodos();
}

// Load work sessions from localStorage
function loadSessions() {
    const storedSessions = localStorage.getItem('workSessions');
    if (storedSessions) {
        workSessions = JSON.parse(storedSessions);
    } else {
        // Create a default session if none exist
        workSessions = [];
    }
    renderSessions();
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

// Save work sessions to localStorage
function saveSessions() {
    localStorage.setItem('workSessions', JSON.stringify(workSessions));
    renderSessions();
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
        priority: currentPriority,
        sessionId: currentSessionId
    };
    
    todos.push(todo);
    todoInput.value = '';
    saveTodos();
}

// Create new work session
function createSession() {
    const name = sessionInput.value.trim();
    if (name === '') {
        return;
    }
    
    const session = {
        id: Date.now(),
        name: name,
        createdAt: new Date().toISOString()
    };
    
    workSessions.push(session);
    sessionInput.value = '';
    saveSessions();
    // Set as current session
    selectSession(session.id);
}

// Delete work session
function deleteSession(id) {
    // Remove session from todos
    todos = todos.filter(todo => todo.sessionId !== id);
    // Remove session
    workSessions = workSessions.filter(session => session.id !== id);
    // If deleted session was current, clear selection
    if (currentSessionId === id) {
        currentSessionId = null;
    }
    saveSessions();
    saveTodos();
}

// Select work session (filter by session)
function selectSession(id) {
    currentSessionId = id;
    renderSessions();
    renderTodos();
}

// Clear session filter (show all tasks)
function clearSessionFilter() {
    currentSessionId = null;
    renderSessions();
    renderTodos();
}

// Assign task to session
function assignTaskToSession(taskId, sessionId) {
    todos = todos.map(todo => 
        todo.id === taskId ? { ...todo, sessionId: sessionId || null } : todo
    );
    saveTodos();
}

// Render work sessions
function renderSessions() {
    sessionList.innerHTML = `
        <div class="session-item ${currentSessionId === null ? 'active' : ''}" onclick="clearSessionFilter()">
            <span>ALL</span>
        </div>
        ${workSessions.length === 0 ? '<div class="no-sessions">No sessions</div>' : ''}
        ${workSessions.map(session => `
            <div class="session-item ${currentSessionId === session.id ? 'active' : ''}" onclick="selectSession(${session.id})">
                <span>${escapeHtml(session.name)}</span>
                <button class="session-delete-btn" onclick="event.stopPropagation(); deleteSession(${session.id})">×</button>
            </div>
        `).join('')}
    `;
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
    
    // Filter by session
    if (currentSessionId !== null) {
        filtered = filtered.filter(todo => todo.sessionId === currentSessionId);
    }
    
    // Filter by status
    switch (currentFilter) {
        case 'active':
            filtered = filtered.filter(todo => !todo.completed);
            break;
        case 'completed':
            filtered = filtered.filter(todo => todo.completed);
            break;
        default:
            // Keep all
            break;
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
            const sessionName = todo.sessionId ? workSessions.find(s => s.id === todo.sessionId)?.name || 'Unknown' : null;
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
                <div class="task-controls">
                    <div class="priority-selector">
                        <select class="priority-select" onchange="changePriority(${todo.id}, this.value)">
                            <option value="high" ${priority === 'high' ? 'selected' : ''}>HIGH</option>
                            <option value="medium" ${priority === 'medium' ? 'selected' : ''}>MED</option>
                            <option value="low" ${priority === 'low' ? 'selected' : ''}>LOW</option>
                        </select>
                    </div>
                    <div class="session-selector">
                        <select class="session-select" onchange="assignTaskToSession(${todo.id}, this.value ? parseInt(this.value) : null)">
                            <option value="">NO SESSION</option>
                            ${workSessions.map(session => `
                                <option value="${session.id}" ${todo.sessionId === session.id ? 'selected' : ''}>${escapeHtml(session.name)}</option>
                            `).join('')}
                        </select>
                    </div>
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

createSessionBtn.addEventListener('click', createSession);

sessionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        createSession();
    }
});

// Tab navigation
function switchTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Update active nav button
    document.querySelectorAll('.nav-tab').forEach(btn => {
        if (btn.dataset.tab === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Initialize tab navigation
document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
    });
});

// Make functions available globally for inline handlers
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;
window.changePriority = changePriority;
window.selectSession = selectSession;
window.deleteSession = deleteSession;
window.clearSessionFilter = clearSessionFilter;
window.assignTaskToSession = assignTaskToSession;

// Initialize app
loadSessions();
loadTodos();

