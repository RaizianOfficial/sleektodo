import React, { useState } from 'react';
import { Search, Trash2, Calendar, AlertCircle, Check } from 'lucide-react';

const HomeTab = ({ tasks, toggleTask, deleteTask, categories }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter tasks based on search query and active category
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || task.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#FE2E4B';
      case 'medium': return '#FB923C';
      case 'low': return '#3B82F6';
      default: return '#3B82F6';
    }
  };

  const getCategoryColor = (categoryName) => {
    const cat = categories.find(c => c.name === categoryName);
    return cat ? cat.color : '#FE2E4B';
  };

  return (
    <div className="app-container" style={{ animation: 'fadeIn 0.3s ease' }}>
      {/* Search Bar Container */}
      <div style={{ position: 'relative', marginTop: '8px' }}>
        <input
          type="text"
          placeholder="Search your tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-text"
          style={{
            width: '100%',
            borderRadius: '9999px', // Pill-shaped search bar per notes
            paddingLeft: '44px',
            height: '46px'
          }}
        />
        <Search 
          size={18} 
          style={{ 
            position: 'absolute', 
            left: '16px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            color: 'var(--text-secondary)' 
          }} 
        />
      </div>

      {/* Category Filter Chips Container */}
      <div>
        <div className="section-title">Categories</div>
        <div className="chips-container">
          <button
            onClick={() => setActiveCategory('All')}
            className={`filter-chip ${activeCategory === 'All' ? 'active' : ''}`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`filter-chip ${activeCategory === cat.name ? 'active' : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div>
        <div className="section-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Tasks ({filteredTasks.length})</span>
          <span className="text-caption" style={{ fontWeight: 500 }}>
            {tasks.filter(t => t.completed).length}/{tasks.length} Completed
          </span>
        </div>

        <div style={{ marginTop: '8px' }}>
          {filteredTasks.length === 0 ? (
            <div className="card-premium" style={{ textAlign: 'center', padding: '32px 16px', borderStyle: 'dashed' }}>
              <AlertCircle size={32} style={{ color: 'var(--text-secondary)', marginBottom: '8px' }} />
              <p style={{ fontWeight: 500, fontSize: '15px' }}>No tasks found</p>
              <p className="text-caption" style={{ marginTop: '4px' }}>
                {searchQuery || activeCategory !== 'All' 
                  ? "Try adjusting your search or category filters" 
                  : "Tap the '+' button below to create a new task"}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div 
                key={task.id} 
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                {/* Custom Interactive Checkbox */}
                <div 
                  className={`checkbox-custom ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTask(task.id)}
                >
                  <Check size={14} strokeWidth={3} />
                </div>

                {/* Grouped Related Info (Proximity Principle) */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span 
                    style={{ 
                      fontSize: '15px', 
                      fontWeight: 500, 
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: 'var(--text-primary)',
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {task.title}
                  </span>
                  
                  {/* Category badge & Priority Indicator row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                    <span 
                      style={{ 
                        fontSize: '11px', 
                        fontWeight: 600, 
                        color: getCategoryColor(task.category),
                        backgroundColor: `${getCategoryColor(task.category)}15`,
                        padding: '2px 8px',
                        borderRadius: '9999px'
                      }}
                    >
                      {task.category}
                    </span>

                    {task.date && (
                      <span className="text-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <Calendar size={11} />
                        {new Date(task.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    )}

                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                      <span 
                        style={{ 
                          width: '6px', 
                          height: '6px', 
                          borderRadius: '50%', 
                          backgroundColor: getPriorityColor(task.priority) 
                        }} 
                      />
                      <span className="text-muted" style={{ textTransform: 'capitalize', fontSize: '11px' }}>
                        {task.priority}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Delete button */}
                <button 
                  onClick={() => deleteTask(task.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    padding: '6px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'color 0.2s ease, background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#FE2E4B';
                    e.currentTarget.style.backgroundColor = 'rgba(254, 46, 75, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeTab;
