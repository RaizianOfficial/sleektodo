import React, { useState, useEffect } from 'react';
import { CheckSquare, Activity, Plus, Folder, User } from 'lucide-react';
import HomeTab from './components/HomeTab';
import StatusTab from './components/StatusTab';
import QuickAddModal from './components/QuickAddModal';
import ListsTab from './components/ListsTab';
import ProfileTab from './components/ProfileTab';
import Confetti from './components/Confetti';
import SplashScreen from './components/SplashScreen';
import './App.css';

// Initial default data if none exists in localStorage
const defaultCategories = [
  { id: 'cat-1', name: 'Personal', color: '#FE2E4B' },
  { id: 'cat-2', name: 'Work', color: '#3B82F6' },
  { id: 'cat-3', name: 'Shopping', color: '#EC4899' },
  { id: 'cat-4', name: 'Health', color: '#4ADE80' },
];

const defaultTasks = [];

function App() {
  // State Initialization
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [username, setUsername] = useState(() => localStorage.getItem('username') || 'Developer User');
  const [avatarImage, setAvatarImage] = useState(() => localStorage.getItem('avatarImage') || null);
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : defaultTasks;
    } catch (e) {
      return defaultTasks;
    }
  });
  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('categories');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : defaultCategories;
    } catch (e) {
      return defaultCategories;
    }
  });
  const [xpPoints, setXpPoints] = useState(() => {
    try {
      const saved = localStorage.getItem('xpPoints');
      const parsed = saved ? parseInt(saved, 10) : 0;
      return isNaN(parsed) ? 0 : parsed;
    } catch (e) {
      return 0;
    }
  });
  const [completedDays, setCompletedDays] = useState(() => {
    try {
      const saved = localStorage.getItem('completedDays');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  });
  const [streakCount, setStreakCount] = useState(0);
  const [currentTab, setCurrentTab] = useState('home');
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [showSplash, setShowSplash] = useState(true);

  // Migration hook to clear default tasks on first load of clean version
  useEffect(() => {
    if (!localStorage.getItem('clean_slate_v1')) {
      localStorage.clear();
      localStorage.setItem('clean_slate_v1', 'true');
      setTasks([]);
      setXpPoints(0);
      setCompletedDays([]);
      setStreakCount(0);
    }
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (avatarImage) {
      localStorage.setItem('avatarImage', avatarImage);
    } else {
      localStorage.removeItem('avatarImage');
    }
  }, [avatarImage]);

  useEffect(() => {
    localStorage.setItem('username', username);
  }, [username]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    // Update daily completions dynamically based on current task list
    const dates = [...new Set(tasks.map(t => t.date))].filter(Boolean);
    const updatedCompletedDays = dates.filter(date => {
      const dateTasks = tasks.filter(t => t.date === date);
      return dateTasks.length > 0 && dateTasks.every(t => t.completed);
    });
    
    setCompletedDays(updatedCompletedDays);
    localStorage.setItem('completedDays', JSON.stringify(updatedCompletedDays));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('xpPoints', xpPoints.toString());
  }, [xpPoints]);

  // Recalculate Streak whenever completed days array updates
  useEffect(() => {
    if (completedDays.length === 0) {
      setStreakCount(0);
      return;
    }
    
    const uniqueDates = [...new Set(completedDays)].sort((a, b) => new Date(b) - new Date(a));
    const todayStr = new Date().toISOString().split('T')[0];
    const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    // Check if either today or yesterday is completed to keep the streak going
    if (!uniqueDates.includes(todayStr) && !uniqueDates.includes(yesterdayStr)) {
      setStreakCount(0);
      return;
    }
    
    let streak = 0;
    // Start count from today if completed, otherwise start from yesterday
    let checkDate = uniqueDates.includes(todayStr) ? new Date() : new Date(Date.now() - 86400000);
    
    while (true) {
      const checkStr = checkDate.toISOString().split('T')[0];
      if (uniqueDates.includes(checkStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1); // Go back one day
      } else {
        break;
      }
    }
    setStreakCount(streak);
  }, [completedDays]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleTask = (id) => {
    setTasks(prevTasks => {
      const taskIndex = prevTasks.findIndex(t => t.id === id);
      if (taskIndex === -1) return prevTasks;
      
      const newTasks = [...prevTasks];
      const isNowCompleted = !newTasks[taskIndex].completed;
      newTasks[taskIndex] = { ...newTasks[taskIndex], completed: isNowCompleted };
      
      // Update XP Points (+10 for completion, -10 for uncheck)
      if (isNowCompleted) {
        setXpPoints(prev => prev + 10);
        setConfettiTrigger(prev => prev + 1);
      } else {
        setXpPoints(prev => Math.max(0, prev - 10));
      }
      
      return newTasks;
    });
  };

  const addTask = ({ title, category, priority, date }) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title,
      category,
      priority,
      date,
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const deleteTask = (id) => {
    const taskToDelete = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    
    // If task was completed, remove its XP
    if (taskToDelete && taskToDelete.completed) {
      setXpPoints(prev => Math.max(0, prev - 10));
    }
  };

  const addCategory = ({ name, color }) => {
    const newCat = {
      id: `cat-${Date.now()}`,
      name,
      color
    };
    setCategories(prev => [...prev, newCat]);
  };

  const deleteCategory = (id) => {
    const catToDelete = categories.find(c => c.id === id);
    if (!catToDelete) return;
    
    setCategories(prev => prev.filter(c => c.id !== id));
    // Reassign tasks belonging to deleted category to default 'Personal'
    setTasks(prevTasks => prevTasks.map(t => 
      t.category === catToDelete.name ? { ...t, category: 'Personal' } : t
    ));
  };

  const resetData = () => {
    localStorage.clear();
    setTasks([]);
    setCategories(defaultCategories);
    setXpPoints(0);
    setCompletedDays([]);
    setStreakCount(0);
    setAvatarImage(null);
    setCurrentTab('home');
  };

  // Check if there are any high priority pending tasks to show notification badge
  const hasHighPriorityPending = tasks.some(t => !t.completed && t.priority === 'high');

  // Helper to map current tab to its corresponding 20%-width navbar slot
  const getSlotIndex = (tab) => {
    switch (tab) {
      case 'home': return 0;
      case 'status': return 1;
      case 'lists': return 3;
      case 'profile': return 4;
      default: return 0;
    }
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      {/* Top Header Shell */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '16px var(--spacing-outer)',
          backgroundColor: 'transparent'
        }}
      >
        <h1 className="header-title">SleekToDo</h1>
        
        {/* Hamburger Menu Icon (Variant 05 - Staggered Circle) */}
        <div className="hamburger-variant-05" onClick={() => setCurrentTab('profile')}>
          <div className="hamburger-line top" />
          <div className="hamburger-line middle" />
          <div className="hamburger-line bottom" />
        </div>
      </div>

      {/* Render Active Tab */}
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {currentTab === 'home' && (
          <HomeTab 
            tasks={tasks} 
            toggleTask={toggleTask} 
            deleteTask={deleteTask} 
            categories={categories}
          />
        )}
        {currentTab === 'status' && (
          <StatusTab 
            streakCount={streakCount} 
            xpPoints={xpPoints} 
            completedDays={completedDays} 
            tasks={tasks}
            theme={theme}
          />
        )}
        {currentTab === 'lists' && (
          <ListsTab 
            categories={categories} 
            addCategory={addCategory} 
            deleteCategory={deleteCategory} 
            tasks={tasks}
          />
        )}
        {currentTab === 'profile' && (
          <ProfileTab 
            theme={theme} 
            toggleTheme={toggleTheme} 
            xpPoints={xpPoints} 
            streakCount={streakCount} 
            resetData={resetData}
            username={username}
            setUsername={setUsername}
            avatarImage={avatarImage}
            setAvatarImage={setAvatarImage}
            tasks={tasks}
          />
        )}
      </main>

      <nav className="nav-bottom-bar">
        {/* Sliding active highlight indicator pill */}
        <div 
          className="nav-active-indicator" 
          style={{ left: `${getSlotIndex(currentTab) * 20}%` }}
        >
          <div className="nav-active-indicator-pill" />
        </div>

        {/* Home Tab */}
        <button 
          onClick={() => setCurrentTab('home')}
          className={`nav-tab-item ${currentTab === 'home' ? 'active' : ''}`}
          title="Home"
        >
          <div className="nav-tab-icon"><CheckSquare size={20} /></div>
        </button>

        {/* Status Tab */}
        <button 
          onClick={() => setCurrentTab('status')}
          className={`nav-tab-item ${currentTab === 'status' ? 'active' : ''}`}
          title="Status"
        >
          <div className="nav-tab-icon"><Activity size={20} /></div>
        </button>

        {/* Floating Center Add "+" Button */}
        <div className="nav-center-btn-outer">
          <button 
            className="nav-center-btn-inner"
            onClick={() => setShowQuickAdd(true)}
            title="Add Task"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Lists/Focus Tab */}
        <button 
          onClick={() => setCurrentTab('lists')}
          className={`nav-tab-item ${currentTab === 'lists' ? 'active' : ''}`}
          title="Focus"
        >
          <div className="nav-tab-icon">
            <Folder size={20} />
            {/* Notification Badge Dot (if high-priority items pending) */}
            {hasHighPriorityPending && <div className="tab-badge" />}
          </div>
        </button>

        {/* Profile Tab */}
        <button 
          onClick={() => setCurrentTab('profile')}
          className={`nav-tab-item ${currentTab === 'profile' ? 'active' : ''}`}
          title="Profile"
        >
          <div className="nav-tab-icon"><User size={20} /></div>
        </button>
      </nav>

      {/* Add Task Modal Sheet */}
      <QuickAddModal 
        isOpen={showQuickAdd}
        onClose={() => setShowQuickAdd(false)}
        onAddTask={addTask}
        categories={categories}
      />

      {/* Celebration Confetti */}
      <Confetti trigger={confettiTrigger} />
    </>
  );
}

export default App;
