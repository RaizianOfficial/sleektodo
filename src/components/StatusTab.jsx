import React from 'react';
import { Flame, Check, Trophy, Star, TrendingUp, Calendar } from 'lucide-react';

// SVG Circular Progress Ring Component for premium level stats
const XpCircleProgress = ({ percent, level, xpPoints }) => {
  const radius = 38;
  const stroke = 6;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: '92px', height: '92px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg height="92" width="92" style={{ transform: 'rotate(-90deg)' }}>
        {/* Background track circle */}
        <circle
          stroke="var(--border-color)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx="46"
          cy="46"
        />
        {/* Active progress circle */}
        <circle
          stroke="var(--accent-brand)"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ 
            strokeDashoffset, 
            transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)', 
            strokeLinecap: 'round' 
          }}
          r={normalizedRadius}
          cx="46"
          cy="46"
          filter="drop-shadow(0 0 5px rgba(254, 46, 75, 0.45))"
        />
      </svg>
      {/* Center text overlay */}
      <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Lvl</span>
        <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '-2px', lineHeight: 1 }}>{level}</span>
      </div>
    </div>
  );
};

const StatusTab = ({ streakCount, xpPoints, completedDays, tasks, theme }) => {
  const pointsPerLevel = 100;
  const currentLevel = Math.floor(xpPoints / pointsPerLevel) + 1;
  const xpInCurrentLevel = xpPoints % pointsPerLevel;
  const levelProgressPercent = (xpInCurrentLevel / pointsPerLevel) * 100;

  // Task progress stats
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.date === todayStr);
  const todayCompleted = todayTasks.filter(t => t.completed).length;
  const todayTotal = todayTasks.length;
  const todayProgressPercent = todayTotal > 0 ? (todayCompleted / todayTotal) * 100 : 0;

  // Calendar Grid calculations (Monday-indexed)
  const getCalendarDays = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    // First day of month (0 = Sun, 1 = Mon, ..., 6 = Sat)
    const firstDay = new Date(year, month, 1).getDay();
    // Monday is index 0 in our grid, so map Sunday(0)->6, Monday(1)->0, etc.
    const emptyCellsCount = firstDay === 0 ? 6 : firstDay - 1;
    
    // Total days in month
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    
    // Fill leading empty cells
    for (let i = 0; i < emptyCellsCount; i++) {
      days.push(null);
    }
    
    // Fill actual days of the month
    for (let d = 1; d <= totalDays; d++) {
      days.push(new Date(year, month, d));
    }
    
    return { days, year, month };
  };

  const { days: calendarDays, year: currentYear, month: currentMonth } = getCalendarDays();
  const monthNames = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];
  const shortDayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="app-container" style={{ animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
      
      {/* 1. Bento Row 1: Asymmetrical Grid split between Streak & Level Progress */}
      <div style={{ display: 'flex', gap: '12px' }}>
        
        {/* Bento Block 1: Flame Streak (Glows & scales) */}
        <div 
          className="card-premium" 
          style={{ 
            flex: 1.15, 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between', 
            padding: '16px',
            minHeight: '150px',
            background: 'linear-gradient(135deg, var(--bg-surface) 0%, rgba(251, 146, 60, 0.04) 100%)'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div 
              className="glow-flame"
              style={{ 
                width: '38px', 
                height: '38px', 
                borderRadius: '12px', 
                backgroundColor: 'rgba(251, 146, 60, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--accent-warning)'
              }}
            >
              <Flame size={20} fill="var(--accent-warning)" />
            </div>
            
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '2px' }}>
              <TrendingUp size={12} /> Active
            </span>
          </div>

          {/* Stats content */}
          <div style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              {streakCount} {streakCount === 1 ? 'Day' : 'Days'}
            </div>
            <div className="text-caption" style={{ fontSize: '11px', marginTop: '4px', fontWeight: 500 }}>
              Streak streak active!
            </div>
          </div>
        </div>

        {/* Bento Block 2: SVG Level Ring */}
        <div 
          className="card-premium" 
          style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '16px',
            minHeight: '150px',
            gap: '8px'
          }}
        >
          <XpCircleProgress percent={levelProgressPercent} level={currentLevel} xpPoints={xpPoints} />
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
              {xpInCurrentLevel} / 100 XP
            </div>
            <span className="text-caption" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Total: {xpPoints} XP
            </span>
          </div>
        </div>

      </div>

      {/* 2. Bento Row 2: Today's Progress Tracker (Glassmorphic card) */}
      <div 
        className="card-premium" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '12px',
          background: 'linear-gradient(135deg, var(--bg-surface) 0%, rgba(254, 46, 75, 0.02) 100%)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Trophy size={16} style={{ color: 'var(--accent-brand)' }} />
            <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>Today's Checklist Progress</span>
          </div>
          {todayTotal > 0 && (
            <span 
              className="text-caption" 
              style={{ 
                fontWeight: 600, 
                fontSize: '11px', 
                color: 'var(--accent-brand)', 
                backgroundColor: 'rgba(254, 46, 75, 0.08)',
                padding: '2px 8px',
                borderRadius: '9999px'
              }}
            >
              {todayCompleted}/{todayTotal} Done
            </span>
          )}
        </div>

        <div>
          <div className="progress-bar-neon" style={{ height: '10px' }}>
            <div 
              className="progress-fill-neon" 
              style={{ 
                width: `${todayTotal > 0 ? todayProgressPercent : 0}%`,
                background: 'linear-gradient(90deg, var(--accent-brand), #FE5D7B)'
              }} 
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
            <span className="text-caption" style={{ fontSize: '11px' }}>
              {todayTotal > 0 
                ? `${Math.round(todayProgressPercent)}% of daily tasks cleared` 
                : 'No tasks scheduled for today'}
            </span>
            {todayTotal > 0 && todayCompleted === todayTotal && (
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-success)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                <Check size={12} strokeWidth={3} /> Perfect Day!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 3. Bento Row 3: Monthly Check-In Tracker (Extended Calendar Grid) */}
      <div className="card-premium" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={16} style={{ color: 'var(--accent-brand)' }} />
            <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>Monthly Habits Grid</span>
          </div>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {monthNames[currentMonth]} {currentYear}
          </span>
        </div>

        {/* Calendar Grid container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Weekday headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', justifyItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
            {shortDayNames.map((dName, idx) => (
              <span 
                key={idx} 
                style={{ 
                  fontSize: '10px', 
                  fontWeight: 600, 
                  color: 'var(--text-secondary)' 
                }}
              >
                {dName}
              </span>
            ))}
          </div>

          {/* Calendar Day Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', justifyItems: 'center' }}>
            {calendarDays.map((dayObj, idx) => {
              if (!dayObj) {
                // Empty cell for alignment offset
                return <div key={`empty-${idx}`} style={{ width: '32px', height: '32px' }} />;
              }

              const dateStr = `${dayObj.getFullYear()}-${String(dayObj.getMonth() + 1).padStart(2, '0')}-${String(dayObj.getDate()).padStart(2, '0')}`;
              const completed = completedDays.includes(dateStr);
              const today = dayObj.toDateString() === new Date().toDateString();
              
              const cellMidnight = new Date(dayObj);
              cellMidnight.setHours(0,0,0,0);
              const todayMidnight = new Date();
              todayMidnight.setHours(0,0,0,0);
              const future = cellMidnight > todayMidnight;

              let cellStyle = {
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 600,
                transition: 'all 0.25s ease',
                position: 'relative',
                cursor: 'default'
              };

              let cellContent = dayObj.getDate();

              if (completed) {
                cellStyle = {
                  ...cellStyle,
                  backgroundColor: 'var(--accent-success)',
                  color: '#0F0E0E',
                  boxShadow: '0 4px 10px rgba(74, 222, 128, 0.25)',
                  transform: 'scale(1.02)'
                };
              } else if (today) {
                cellStyle = {
                  ...cellStyle,
                  backgroundColor: 'rgba(254, 46, 75, 0.05)',
                  border: `2px solid var(--accent-brand)`,
                  color: 'var(--accent-brand)',
                  animation: 'pulseGlow 2s infinite alternate'
                };
              } else if (future) {
                cellStyle = {
                  ...cellStyle,
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  opacity: 0.35
                };
              } else {
                // Past incomplete day
                cellStyle = {
                  ...cellStyle,
                  backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)'
                };
              }

              return (
                <div key={idx} style={cellStyle} title={dateStr}>
                  {cellContent}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Helper legend footer */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '10px', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '10px', marginTop: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'var(--accent-success)' }} />
            <span>Completed</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', border: '1.5px solid var(--accent-brand)', backgroundColor: 'rgba(254, 46, 75, 0.05)' }} />
            <span>Today</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.03)', border: '1px solid var(--border-color)' }} />
            <span>Missed</span>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default StatusTab;
