import type { Todo } from '../../types/todo';
import TodoItem from '../TodoItem/TodoItem';

/**
 * Props interface for TodoList component
 */
interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onEditTodo: (id: string, newText: string) => void;
  emptyMessage?: string;
}

/**
 * TodoList Component
 * 
 * Displays a list of todo items.
 * Shows an empty state when no todos are present.
 * 
 * @param {TodoListProps} props - Component props
 * @returns {JSX.Element} A list of todo items or an empty state message
 */
const TodoList = ({
  todos,
  onToggleTodo,
  onDeleteTodo,
  onEditTodo,
  emptyMessage = 'No todos yet. Add one above!',
}: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400">
        <p className="text-sm sm:text-base">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
          onEdit={onEditTodo}
        />
      ))}
    </ul>
  );
};

export default TodoList;
