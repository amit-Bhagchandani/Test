import { useState, useRef, useEffect } from 'react';
import { FaTrash, FaEdit, FaTimes } from 'react-icons/fa';

/**
 * Props interface for TodoItem component
 */
interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

/**
 * TodoItem Component
 * 
 * A single todo item that can be marked as complete, edited, or deleted.
 * Supports both view and edit modes with smooth transitions.
 * 
 * @param {TodoItemProps} props - Component props
 * @returns {JSX.Element} A single todo item with interactive controls
 */
const TodoItem = ({
  id,
  text: initialText,
  completed,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps) => {
  // State for edit mode and todo text
  const [isEditing, setIsEditing] = useState(false);
  const [todoText, setTodoText] = useState(initialText);
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Focuses the input field when entering edit mode
   */
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      // Move cursor to end of text
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
    }
  }, [isEditing]);

  /**
   * Handles saving the edited todo
   */
  const handleSave = () => {
    const trimmedText = todoText.trim();
    if (trimmedText) {
      onEdit(id, trimmedText);
      setIsEditing(false);
    } else {
      // If empty, revert to original text and exit edit mode
      setTodoText(initialText);
      setIsEditing(false);
    }
  };

  /**
   * Handles key press events in the edit input
   * @param {React.KeyboardEvent} e - Keyboard event
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      // Revert changes on Escape
      setTodoText(initialText);
      setIsEditing(false);
    }
  };

  return (
    <li 
      className={`group flex items-center justify-between px-2 py-2.5 sm:py-3.5 transition-colors hover:bg-sky-50 dark:hover:bg-gray-700/40 ${
        completed ? 'bg-transparent' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center flex-1 gap-2.5 sm:gap-3 md:gap-4 min-w-0">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
          className="checkbox-custom"
          aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
        />
        
        {isEditing ? (
          <form onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }} className="flex-1">
            <input
              ref={inputRef}
              type="text"
              value={todoText}
              onChange={(e) => setTodoText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              className="w-full px-3 sm:px-4 py-2 text-base sm:text-lg border border-gray-300 dark:border-gray-500 rounded-xl focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:focus:ring-gray-700/40 bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
            />
          </form>
        ) : (
          <span
            className={`flex-1 text-[15px] sm:text-base md:text-lg cursor-pointer transition-colors truncate leading-relaxed ${
              completed 
                ? 'line-through text-gray-500 dark:text-gray-400' 
                : 'text-gray-900 dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            onDoubleClick={() => !completed && setIsEditing(true)}
            title="Double-click to edit"
          >
            {todoText}
          </span>
        )}
      </div>
      
      <div className="flex items-center gap-1.5 sm:gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
        {!completed && (
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-sky-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600/30 rounded-lg focus:outline-none transition-colors"
            aria-label="Edit todo"
          >
            <FaEdit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        )}
        <button
          onClick={() => onDelete(id)}
          className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg focus:outline-none transition-colors"
          aria-label="Delete todo"
        >
          <FaTrash className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
