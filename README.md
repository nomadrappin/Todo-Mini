# Todo++

A minimalist todo list application with Bauhaus-inspired design, featuring priority management and work session organization.

## 🎨 Design Philosophy

Todo++ embraces the Bauhaus school of design and minimalist principles:

- **Geometric Forms**: Sharp, rectangular shapes with no rounded corners
- **Primary Colors**: Strategic use of red, yellow, and blue for functional elements
- **Bold Typography**: Uppercase, sans-serif fonts with clear hierarchy
- **Grid-Based Layout**: Structured, organized interface following the rule of thirds
- **Form Follows Function**: Every element serves a clear purpose

## ✨ Features

### Core Functionality
- ✅ **Add Tasks**: Create new todo items with a simple input
- ✅ **Mark Complete**: Check off tasks as you finish them
- ✅ **Delete Tasks**: Remove tasks with a single click
- ✅ **Filter Tasks**: View all, active, or completed tasks
- ✅ **Persistent Storage**: All data saved in browser localStorage

### Priority System
- 🟥 **HIGH Priority**: Red indicator for urgent tasks
- 🟨 **MED Priority**: Yellow indicator for medium-priority tasks (default)
- 🟦 **LOW Priority**: Blue indicator for low-priority tasks
- Tasks automatically sort by priority (high → medium → low)
- Change priority on any task using the dropdown menu

### Work Sessions
- 📋 **Create Sessions**: Organize tasks into named work sessions
- 🎯 **Assign Tasks**: Assign tasks to specific sessions automatically or manually
- 🔍 **Filter by Session**: View tasks for a specific session
- 🗑️ **Delete Sessions**: Remove sessions (tasks are preserved)

## 🚀 Getting Started

### Installation

No installation required! Simply open `index.html` in a modern web browser.

```bash
# Clone the repository
git clone <repository-url>

# Open in browser
open index.html
```

### Usage

1. **Adding Tasks**
   - Type your task in the input field
   - Press Enter or click the "+" button
   - Tasks are automatically assigned to the currently selected session (if any)

2. **Setting Priority**
   - Select HIGH, MED, or LOW before adding a task
   - Or change priority using the dropdown on any existing task

3. **Creating Work Sessions**
   - Type a session name in the "New session" field
   - Click "+" or press Enter
   - The new session becomes active automatically

4. **Filtering**
   - Click "ALL", "ACTIVE", or "DONE" to filter by completion status
   - Click a session name to view only tasks in that session
   - Click "ALL" in the session list to view all tasks

5. **Managing Tasks**
   - Check the checkbox to mark a task as complete
   - Use the priority dropdown to change task priority
   - Use the session dropdown to assign/reassign tasks to sessions
   - Click "×" to delete a task

## 📁 File Structure

```
Todo++/
├── index.html      # Main HTML structure
├── styles.css      # Bauhaus-inspired styling
├── script.js       # Application logic and functionality
└── README.md       # This file
```

## 🛠️ Technical Details

### Technologies
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No dependencies, pure JavaScript

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Data Storage
All data is stored in the browser's `localStorage`, including:
- Todo items (text, priority, completion status, session assignment)
- Work sessions (name, creation date)
- No server or database required

## 🎯 Key Features in Detail

### Priority Indicators
- **Visual Bar**: Colored vertical bar on the left edge of each task
- **Color Square**: Small colored square next to the checkbox
- **Priority Dropdown**: Change priority on any task

### Session Management
- **Automatic Assignment**: New tasks are assigned to the active session
- **Manual Assignment**: Use the session dropdown on any task
- **Session Filtering**: Click a session to see only its tasks
- **Session Deletion**: Remove sessions (tasks remain but lose session assignment)

### Responsive Design
- Works on desktop and mobile devices
- Adapts layout for smaller screens
- Maintains Bauhaus aesthetic across all screen sizes

## 🎨 Color Palette

- **Red** (`#E20000`): High priority, delete actions
- **Yellow** (`#FFED00`): Medium priority, clear actions
- **Blue** (`#0066FF`): Low priority, hover states
- **Black** (`#000000`): Primary text, borders, active states
- **White** (`#FFFFFF`): Background, text on dark backgrounds

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. The code is clean, well-commented, and easy to modify.

## 📧 Contact

For questions or suggestions, please open an issue in the repository.

---

**Built with ❤️ and a passion for clean, functional design.**

