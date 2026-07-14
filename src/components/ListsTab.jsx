import React, { useState } from 'react';
import { Tag, Plus, Trash2, FolderPlus } from 'lucide-react';

const ListsTab = ({ categories, addCategory, deleteCategory, tasks }) => {
  const [newCatName, setNewCatName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#FE2E4B'); // Default brand red

  const colorsPalette = [
    '#FE2E4B', // Brand Red
    '#3B82F6', // Blue
    '#4ADE80', // Green
    '#A855F7', // Purple
    '#FB923C', // Orange
    '#EC4899', // Pink
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    
    // Check if category already exists
    if (categories.some(c => c.name.toLowerCase() === newCatName.trim().toLowerCase())) {
      alert("This category already exists!");
      return;
    }

    addCategory({
      name: newCatName.trim(),
      color: selectedColor
    });
    setNewCatName('');
  };

  const getTaskStats = (catName) => {
    const catTasks = tasks.filter(t => t.category === catName);
    const total = catTasks.length;
    const pending = catTasks.filter(t => !t.completed).length;
    const highPriorityPending = catTasks.filter(t => !t.completed && t.priority === 'high').length;
    return { total, pending, highPriorityPending };
  };

  return (
    <div className="app-container" style={{ animation: 'fadeIn 0.3s ease' }}>
      
      {/* Add New Category Card */}
      <div className="card-premium">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <FolderPlus size={18} style={{ color: 'var(--accent-brand)' }} />
          <span style={{ fontWeight: 600, fontSize: '15px' }}>Create Workspace Category</span>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Input field */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="new-category-name">Category Name</label>
            <input
              type="text"
              id="new-category-name"
              placeholder="e.g. Side Hustle, Shopping list"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              className="input-text"
              required
            />
          </div>

          {/* Color Picker dots */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span className="form-label">Theme Color</span>
            <div style={{ display: 'flex', gap: '10px', padding: '4px 0' }}>
              {colorsPalette.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setSelectedColor(col)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: col,
                    border: selectedColor === col ? '3px solid var(--text-primary)' : '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transform: selectedColor === col ? 'scale(1.15)' : 'scale(1)',
                    transition: 'transform 0.2s ease, border 0.2s ease',
                    boxShadow: selectedColor === col ? `0 0 10px ${col}60` : 'none'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="btn-primary" style={{ height: '42px', marginTop: '4px' }}>
            <Plus size={16} /> Create Category
          </button>
        </form>
      </div>

      {/* Categories List */}
      <div>
        <div className="section-title">Workspace Directories</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {categories.map((cat) => {
            const stats = getTaskStats(cat.name);
            const isDefault = ['Personal', 'Work', 'Shopping', 'Health'].includes(cat.name);

            return (
              <div 
                key={cat.id} 
                className="card-premium" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  borderLeft: `4px solid ${cat.color}`
                }}
              >
                {/* Left side details */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: '10px', 
                      backgroundColor: `${cat.color}15`, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: cat.color,
                      position: 'relative'
                    }}
                  >
                    <Tag size={16} />
                    {/* 2px notification badge on category icon for pending items */}
                    {stats.pending > 0 && (
                      <span 
                        style={{
                          position: 'absolute',
                          top: '-2px',
                          right: '-2px',
                          width: '8px',
                          height: '8px',
                          backgroundColor: stats.highPriorityPending > 0 ? '#FE2E4B' : 'var(--text-secondary)',
                          borderRadius: '50%',
                          border: '2px solid var(--bg-surface)'
                        }}
                      />
                    )}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
                      {cat.name}
                    </div>
                    <div className="text-caption" style={{ fontSize: '12px', marginTop: '2px' }}>
                      {stats.total === 0 
                        ? 'No tasks' 
                        : `${stats.pending} pending / ${stats.total - stats.pending} completed`}
                    </div>
                  </div>
                </div>

                {/* Right side delete button */}
                {!isDefault && (
                  <button
                    onClick={() => deleteCategory(cat.id)}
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
                )}
              </div>
            );
          })}
        </div>
      </div>
      
    </div>
  );
};

export default ListsTab;
