function TodoFilters({ filter, onFilterChange, activeCount }) {
  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'completed', label: 'Выполненные' }
  ];

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '2px solid #eee'
    }}>
      <span>Осталось задач: {activeCount}</span>
      <div>
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            style={{
              margin: '0 5px',
              padding: '5px 10px',
              background: filter === value ? '#007bff' : '#f0f0f0',
              color: filter === value ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TodoFilters;