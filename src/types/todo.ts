/**
 * Represents a single todo item in the application.
 * Each todo has a unique identifier, text content, and completion status.
 */
export interface Todo {
  /**
   * Unique identifier for the todo item
   * @type {string}
   */
  id: string;
  
  /**
   * The text content of the todo
   * @type {string}
   */
  text: string;
  
  /**
   * Completion status of the todo
   * @type {boolean}
   */
  completed: boolean;
}

/**
 * Type representing the possible filter states for the todo list
 * - 'all': Show all todos
 * - 'active': Show only uncompleted todos
 * - 'completed': Show only completed todos
 */
export type TodoFilter = 'all' | 'active' | 'completed';
