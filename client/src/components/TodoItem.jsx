import styles from './TodoItem.module.css';

const priorityLabels = { high: 'High', medium: 'Med', low: 'Low' };

export default function TodoItem({ todo, onToggle, onDelete, onEdit, dragHandlers }) {
  return (
    <div
      className={`${styles.item} ${todo.completed ? styles.completed : ''}`}
      data-testid="todo-item"
      data-todo-id={todo.id}
      draggable
      {...dragHandlers}
    >
      <div className={styles.dragHandle} aria-hidden="true">&#x2630;</div>
      <input
        className={styles.checkbox}
        type="checkbox"
        aria-label={`Complete ${todo.title}`}
        checked={!!todo.completed}
        onChange={() => onToggle(todo)}
      />
      <div className={styles.content}>
          <span className={styles.title} data-testid="todo-title">{todo.title}</span>
        <div className={styles.meta}>
          {todo.category && <span className={styles.category}>{todo.category}</span>}
          <span className={`${styles.priority} ${styles[todo.priority]}`}>
            {priorityLabels[todo.priority] || todo.priority}
          </span>
        </div>
      </div>
      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          type="button"
          aria-label={`Edit ${todo.title}`}
          onClick={() => onEdit(todo)}
          title="Edit"
        >
          &#9998;
        </button>
        <button
          className={styles.deleteBtn}
          type="button"
          aria-label={`Delete ${todo.title}`}
          onClick={() => onDelete(todo.id)}
          title="Delete"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
