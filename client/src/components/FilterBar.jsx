import styles from './FilterBar.module.css';

export default function FilterBar({ filters, onChange, categories }) {
  const update = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className={styles.bar}>
      <input
        className={styles.search}
        type="text"
        placeholder="Search..."
        aria-label="Search tasks"
        value={filters.search}
        onChange={(e) => update('search', e.target.value)}
      />
      <select
        className={styles.select}
        aria-label="Category filter"
        value={filters.category}
        onChange={(e) => update('category', e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        className={styles.select}
        aria-label="Priority filter"
        value={filters.priority}
        onChange={(e) => update('priority', e.target.value)}
      >
        <option value="">All Priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  );
}
