import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo } from '../../types/todo';
import TodoList from '../TodoList/TodoList';
import TimeDisplay from '../TimeDisplay/TimeDisplay';
import { FaPlus, FaMoon, FaSun } from 'react-icons/fa';
import { useDarkMode } from '../../hooks/useDarkMode';

/**
 * TodoApp Component
 * 
 * The main application component that manages the todo list state and UI.
 * Handles all CRUD operations for todos and manages the dark/light theme.
 * Persists todos to localStorage and retrieves them on initial load.
 * 
 * @returns {JSX.Element} The main todo application with header, input, and todo list
 */
const TodoApp = () => {
  const { isDark, toggleDarkMode } = useDarkMode();
  const [todos, setTodos] = useState<Todo[]>(() => {
    // Load todos from localStorage on initial render
    const saved = localStorage.getItem('todos-react-19');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos-react-19', JSON.stringify(todos));
  }, [todos]);

  /**
   * Toggles the completed status of a todo
   * @param {string} id - The ID of the todo to toggle
   */
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Deletes a todo from the list
   * @param {string} id - The ID of the todo to delete
   */
  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  /**
   * Updates the text of a todo
   * @param {string} id - The ID of the todo to update
   * @param {string} newText - The new text for the todo
   */
  const editTodo = (id: string, newText: string) => {
    if (!newText.trim()) return;
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  /**
   * Adds a new todo to the list
   */
  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo: Todo = {
      id: uuidv4(),
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  /**
   * Clears all completed todos from the list
   */
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Filter todos based on the current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all' filter
  });

  // Count active todos
  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-4 sm:p-6 flex flex-col">
      <div className="flex-1">
        <div className="max-w-3xl mx-auto py-4 sm:py-6">
        <div className="mb-4 sm:mb-6 relative">
          <button
            onClick={toggleDarkMode}
            className="absolute right-0 top-0 p-2.5 sm:p-3 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {isDark ? <FaSun className="text-amber-500 text-xl" /> : <FaMoon className="text-gray-600 dark:text-gray-300 text-xl" />}
          </button>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">TodoFlow</h1>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mt-1">Stay organized, stay productive</p>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 gap-5 sm:gap-6 md:gap-7">
          <TimeDisplay />
          
          <div className="bg-sky-50 dark:bg-gray-800 rounded-2xl shadow-sm border border-sky-100 dark:border-gray-700 p-5 sm:p-7">
            <form onSubmit={addTodo} className="mb-3 sm:mb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-3.5">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="What would you like to accomplish today?"
                  aria-label="New task"
                  autoComplete="off"
                  className="flex-1 px-4 sm:px-5 py-3 sm:py-3.5 text-base sm:text-lg border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="px-5 sm:px-6 py-3 sm:py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-xl transition-colors duration-200 shadow-sm hover:shadow flex items-center justify-center gap-2 w-full sm:w-auto text-base sm:text-lg"
                >
                  <FaPlus className="text-base" />
                  <span>Add Task</span>
                </button>
              </div>
            </form>

            <div className="mb-5 sm:mb-6">
              <div role="status" aria-live="polite" className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 gap-2">
                <span>{activeTodos.length} task{activeTodos.length !== 1 ? 's' : ''} remaining</span>
                <span>{todos.length} total</span>
              </div>
              
              <div className="flex flex-wrap mb-5 sm:mb-6">
                <div className="inline-flex items-center rounded-full border border-sky-200 dark:border-gray-700 bg-sky-100 dark:bg-gray-800 p-1.5 mx-auto gap-1.5">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-1.5 rounded-full text-sm sm:text-base font-medium transition-colors ${
                      filter === 'all'
                        ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                        : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    aria-pressed={filter === 'all'}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilter('active')}
                    className={`px-4 py-1.5 rounded-full text-sm sm:text-base font-medium transition-colors ${
                      filter === 'active'
                        ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                        : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    aria-pressed={filter === 'active'}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setFilter('completed')}
                    className={`px-4 py-1.5 rounded-full text-sm sm:text-base font-medium transition-colors ${
                      filter === 'completed'
                        ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                        : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    aria-pressed={filter === 'completed'}
                  >
                    Completed
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-sky-50 dark:bg-gray-800 rounded-2xl shadow-sm border border-sky-100 dark:border-gray-700 overflow-hidden">
              <TodoList
                todos={filteredTodos}
                onToggleTodo={toggleTodo}
                onDeleteTodo={deleteTodo}
                onEditTodo={editTodo}
              />
            </div>

            {completedTodos.length > 0 && (
              <div className="mt-5 pt-5 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={clearCompleted}
                  className="w-full px-4 py-2 bg-transparent text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 font-medium rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-200 dark:focus:ring-red-800"
                >
                  Clear {completedTodos.length} completed task{completedTodos.length !== 1 ? 's' : ''}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      </div>
      <footer className="max-w-3xl mx-auto text-center py-3 sm:py-4 text-gray-500 dark:text-gray-400 text-sm">
        Double-click to edit • Built with React 19 & Modern CSS
      </footer>
    </div>
  );
};

export default TodoApp;
