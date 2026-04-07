# React To-Do List Application

A modern, fully-featured To-Do List application built with React that demonstrates practical state management, localStorage persistence, and responsive UI design.

## 📋 Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with name and description
- ✏️ **Edit Tasks** - Update existing task details with validation
- 🗑️ **Delete Tasks** - Remove tasks with confirmation prompts
- ✔️ **Mark as Complete** - Toggle task completion status with visual distinction
- 📊 **Task Statistics** - View count of total, active, and completed tasks

### Advanced Features
- 🔍 **Filter Tasks** - View all tasks, active tasks, or completed tasks
- 💾 **localStorage Persistence** - Tasks are automatically saved and restored between sessions
- ✨ **Form Validation** - Ensures task names (min 3 chars) and descriptions (min 5 chars) are valid
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern Styling** - Beautiful UI with gradients, animations, and smooth transitions
- ♿ **Accessibility** - Semantic HTML and ARIA labels for better accessibility

## 🏗️ Project Structure

```
Managing State in React/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.js          # Form component for adding/editing tasks
│   │   ├── TaskForm.css
│   │   ├── TaskList.js          # List component for displaying all tasks
│   │   ├── TaskList.css
│   │   ├── TaskItem.js          # Individual task item component
│   │   └── TaskItem.css
│   ├── utils/
│   │   └── storageUtils.js      # localStorage utility functions
│   ├── App.js                   # Main application component with state management
│   ├── App.css
│   ├── index.js                 # React entry point
│   └── index.css                # Global styles
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd "Managing State in React"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The app will open at [http://localhost:3000](http://localhost:3000) in your default browser.

### Development

To stop the development server, press `Ctrl+C` in your terminal.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## 📝 How to Use

### Adding a Task
1. Fill in the **Task Name** field (minimum 3 characters)
2. Fill in the **Task Description** field (minimum 5 characters)
3. Click the **"Add Task"** button
4. Your task will appear at the top of the task list

### Editing a Task
1. Click the **Edit** button on any task
2. The form will populate with the current task details
3. Update the information as needed
4. Click **"Update Task"** to save changes
5. Or click **Cancel** to discard changes

### Completing a Task
- Check the checkbox next to a task name to mark it as complete
- Completed tasks will appear with a strikethrough and grayed-out text
- Uncheck to mark the task as incomplete again

### Deleting a Task
1. Click the **Delete** button on any task
2. Confirm the deletion in the popup dialog
3. The task will be permanently removed from the list

### Filtering Tasks
- Click **"All Tasks"** to view all tasks
- Click **"Active"** to view only incomplete tasks
- Click **"Completed"** to view only completed tasks

## 🎨 Component Architecture

### *App.js* - Main Component
- Manages global application state
- Handles localStorage integration
- Coordinates data flow between components

### *TaskForm.js* - Form Component
- Handles user input for task creation and editing
- Implements form validation
- Shows validation error messages

### *TaskList.js* - List Display Component
- Displays all tasks based on filter selection
- Shows task statistics
- Provides filtering functionality

### *TaskItem.js* - Individual Task Component
- Displays task details
- Handles task-specific actions (edit, delete, complete)
- Manages delete confirmation

## 💾 State Management

The application uses React's built-in **`useState`** hook for state management:

```javascript
// Tasks state - stores array of task objects
const [tasks, setTasks] = useState([]);

// Editing state - tracks which task is being edited
const [editingTask, setEditingTask] = useState(null);
```

### Task Object Structure
```javascript
{
  id: 1234567890,                          // Unique identifier (timestamp)
  name: "Task Name",                       // Task title
  description: "Task Description",         // Task details
  completed: false,                        // Completion status
  createdAt: "2026-04-07T10:30:00.000Z"   // Creation timestamp
}
```

## 💾 localStorage Integration

Tasks are automatically persisted to the browser's localStorage:

- **Automatic Loading**: Tasks are loaded when the app initializes
- **Automatic Saving**: Tasks are saved whenever the task list changes
- **Data Key**: `todoTasks` - stores entire task array as JSON

### How It Works
```javascript
// Load tasks from storage on app mount
useEffect(() => {
  const storedTasks = loadTasksFromStorage();
  setTasks(storedTasks);
}, []);

// Save tasks whenever they change
useEffect(() => {
  saveTasksToStorage(tasks);
}, [tasks]);
```

## ✨ Styling Highlights

- **Gradient backgrounds** for visual appeal
- **Smooth animations** on component entrance and interactions
- **Color-coded tasks** - Active tasks (purple left border), Completed tasks (green left border)
- **Hover effects** on interactive elements
- **Responsive breakpoints** for mobile (480px), tablet (768px), and desktop

## 🔍 Validation Rules

### Task Name
- Minimum 3 characters required
- Cannot be empty or whitespace only
- Error message: "Task name must be at least 3 characters"

### Task Description
- Minimum 5 characters required
- Cannot be empty or whitespace only
- Error message: "Task description must be at least 5 characters"

Both fields are trimmed before validation to remove leading/trailing whitespace.

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop** (>768px) - Two-column layout
- **Tablet** (481px-768px) - Single column with adjusted spacing
- **Mobile** (<480px) - Single column with optimized touch targets

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📚 Technologies Used

- **React 18.2.0** - UI framework
- **JavaScript ES6+** - Programming language
- **CSS3** - Styling with gradients, flexbox, and animations
- **localStorage API** - Client-side data persistence

## 🚀 Optional Enhancements

Future versions could include:

- 🏷️ **Task Tags** - Add categories or tags to tasks
- 📅 **Due Dates** - Set and display task deadlines
- ⭐ **Priority Levels** - Mark tasks as high, medium, or low priority
- 🔍 **Search Functionality** - Search tasks by name or description
- 📁 **Task Categories** - Organize tasks into different folders
- 🎯 **Sub-tasks** - Create subtasks within main tasks
- ☁️ **Cloud Sync** - Sync tasks across devices with backend API
- 🌙 **Dark Mode** - Toggle between light and dark themes

## 🐛 Troubleshooting

### Tasks not persisting?
- Check if localStorage is enabled in your browser
- Clear browser cache and reload the page
- Open DevTools (F12) and check Application > localStorage

### Form validation not working?
- Ensure you've entered at least 3 characters for the task name
- Ensure you've entered at least 5 characters for the description
- Check browser console for any errors (F12 > Console)

### Styles not loading?
- Hard refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache
- Restart the development server

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a React State Management demonstration project.

---

**Happy task management! 🎉**
