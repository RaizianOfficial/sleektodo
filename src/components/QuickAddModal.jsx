import React, { useState, useEffect } from 'react';
import { X, Calendar, AlertTriangle, Tag } from 'lucide-react';

const QuickAddModal = ({ isOpen, onClose, onAddTask, categories }) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const timer = setTimeout(() => setIsAnimating(true), 20); // Delay to trigger transition after render
      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => setShouldRender(false), 350); // Delay unmount until slide-down finishes
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const todayStr = new Date().toISOString().split('T')[0];
  
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Personal');
  const [priority, setPriority] = useState('medium');
  const [date, setDate] = useState(todayStr);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAddTask({
      title: title.trim(),
      category,
      priority,
      date
    });
    
    // Reset form states
    setTitle('');
    setCategory(categories[0]?.name || 'Personal');
    setPriority('medium');
    setDate(todayStr);
    onClose();
  };

  if (!shouldRender) return null;

  return (
    <div className={`modal-overlay ${isAnimating ? 'is-active' : ''}`} onClick={onClose}>
      <div 
        className="modal-sheet" 
        onClick={(e) => e.stopPropagation()} /* Prevents closing when clicking sheet */
      >
        {/* Header */}
        <div className="modal-sheet-header">
          <h2 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Create New Task</h2>
          <button onClick={onClose} className="close-btn">
            <X size={20} />
          </button>
        </div>

        {/* Task Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Title Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">Task Name</label>
            <input
              type="text"
              id="task-title"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-text"
              required
              autoFocus
            />
          </div>

          {/* Row of Category & Date */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            {/* Category Select */}
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="form-label" htmlFor="task-category">Category</label>
              <div style={{ position: 'relative' }}>
                <select
                  id="task-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-text"
                  style={{ width: '100%', paddingLeft: '40px', appearance: 'none' }}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
                <Tag 
                  size={16} 
                  style={{ 
                    position: 'absolute', 
                    left: '14px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: 'var(--text-secondary)',
                    pointerEvents: 'none'
                  }} 
                />
              </div>
            </div>

            {/* Date Select */}
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="form-label" htmlFor="task-date">Due Date</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="date"
                  id="task-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="input-text"
                  style={{ width: '100%', paddingLeft: '40px' }}
                />
                <Calendar 
                  size={16} 
                  style={{ 
                    position: 'absolute', 
                    left: '14px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: 'var(--text-secondary)',
                    pointerEvents: 'none'
                  }} 
                />
              </div>
            </div>
          </div>

          {/* Priority selector (Horizontal radio tabs) */}
          <div className="form-group">
            <label className="form-label">Priority</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['low', 'medium', 'high'].map((p) => {
                let activeColor = 'var(--text-secondary)';
                if (p === 'low') activeColor = '#3B82F6';
                if (p === 'medium') activeColor = '#FB923C';
                if (p === 'high') activeColor = '#FE2E4B';

                const isSelected = priority === p;

                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className="btn-secondary"
                    style={{
                      flex: 1,
                      height: '42px',
                      borderRadius: '12px',
                      fontSize: '13px',
                      textTransform: 'capitalize',
                      borderColor: isSelected ? activeColor : 'var(--border-color)',
                      backgroundColor: isSelected ? `${activeColor}15` : 'transparent',
                      color: isSelected ? activeColor : 'var(--text-primary)',
                      fontWeight: isSelected ? 600 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <span 
                      style={{ 
                        width: '6px', 
                        height: '6px', 
                        borderRadius: '50%', 
                        backgroundColor: activeColor 
                      }} 
                    />
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Actions */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button 
              type="button" 
              onClick={onClose} 
              className="btn-secondary" 
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ flex: 2 }}
            >
              Add Task
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default QuickAddModal;
