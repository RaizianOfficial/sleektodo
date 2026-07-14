import React, { useState, useRef } from 'react';
import { 
  User, 
  ShieldAlert, 
  Sliders, 
  Moon, 
  Sparkles, 
  ChevronRight, 
  RefreshCw, 
  LogOut, 
  Check, 
  Camera, 
  Edit2, 
  Trash2,
  X
} from 'lucide-react';

const ProfileTab = ({ 
  theme, 
  toggleTheme, 
  xpPoints, 
  streakCount, 
  resetData, 
  username, 
  setUsername, 
  avatarImage, 
  setAvatarImage,
  tasks = []
}) => {
  const fileInputRef = useRef(null);

  // Custom states for bio and social handles
  const [bio, setBio] = useState(() => localStorage.getItem('profile_bio') || 'Dream big. Work hard. Stay focused. 🚀');
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [tempBio, setTempBio] = useState(bio);
  
  const [socialLinks, setSocialLinks] = useState(() => {
    try {
      const saved = localStorage.getItem('profile_socials');
      const parsed = saved ? JSON.parse(saved) : null;
      if (parsed) {
        return {
          instagram: parsed.instagram || '',
          github: parsed.github || '',
          whatsapp: parsed.whatsapp || parsed.linkedin || '', // Migrate from linkedin to whatsapp key
          website: parsed.website || ''
        };
      }
      return { instagram: '', github: '', whatsapp: '', website: '' };
    } catch (e) {
      return { instagram: '', github: '', whatsapp: '', website: '' };
    }
  });

  // State to manage inline link editing
  const [editingPlatform, setEditingPlatform] = useState(null); // 'instagram', 'github', 'linkedin', 'website', or null
  const [linkInput, setLinkInput] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // limit 2MB
        alert("Image is too large! Please choose an image under 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [tempUsername, setTempUsername] = useState(username);

  const handleUsernameSave = (e) => {
    e.preventDefault();
    if (tempUsername.trim()) {
      setUsername(tempUsername.trim());
      setIsEditingUsername(false);
    }
  };

  const handleBioSave = (e) => {
    e.preventDefault();
    const cleanBio = tempBio.trim() || 'No bio status set.';
    setBio(cleanBio);
    localStorage.setItem('profile_bio', cleanBio);
    setIsEditingBio(false);
  };

  const handleStartEditLink = (platform) => {
    setLinkInput(socialLinks[platform] || '');
    setEditingPlatform(platform);
  };

  const handleSaveLinkInline = (e) => {
    e.preventDefault();
    const updated = { ...socialLinks, [editingPlatform]: linkInput.trim() };
    setSocialLinks(updated);
    localStorage.setItem('profile_socials', JSON.stringify(updated));
    setEditingPlatform(null);
  };

  const handleRemoveLink = (platform, e) => {
    e.stopPropagation(); // Stop parent row click trigger
    if (window.confirm(`Are you sure you want to disconnect your ${platform} link?`)) {
      const updated = { ...socialLinks, [platform]: '' };
      setSocialLinks(updated);
      localStorage.setItem('profile_socials', JSON.stringify(updated));
    }
  };

  const handleResetConfirm = () => {
    if (window.confirm("Are you sure you want to reset all app data? This will delete all your tasks, categories, XP points, and streak counts!")) {
      resetData();
      alert("App data reset successfully!");
      window.location.reload();
    }
  };

  // Level calculator
  const currentLevel = Math.floor(xpPoints / 100) + 1;

  // Real-time completed tasks
  const completedCount = tasks.filter(t => t.completed).length;

  // Gamified ranks based on levels
  const getRankTitle = (lvl) => {
    if (lvl <= 1) return 'Novice';
    if (lvl <= 3) return 'Rising Star';
    if (lvl <= 6) return 'Achiever';
    if (lvl <= 10) return 'Elite Goal-Getter';
    return 'Legendary Master';
  };

  return (
    <div className="app-container" style={{ animation: 'fadeIn 0.3s ease', display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '32px' }}>
      
      {/* 1. Header Hero Card */}
      <div className="card-premium-glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          {/* Avatar with status green dot wrapper */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div 
              className="avatar-container" 
              onClick={() => fileInputRef.current.click()}
              style={{ cursor: 'pointer' }}
              title="Upload profile picture"
            >
              {avatarImage ? (
                <img 
                  src={avatarImage} 
                  alt="Profile" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'var(--accent-brand)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '18px'
                }}>
                  {username ? username.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              
              {/* Camera Overlay on Hover */}
              <div className="avatar-hover-overlay">
                <Camera size={14} />
              </div>
            </div>
            {/* Green dot as sibling outside overflow:hidden */}
            <div className="avatar-online-dot" />
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />

          {/* Name & status */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {isEditingUsername ? (
              <form onSubmit={handleUsernameSave} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input
                  type="text"
                  value={tempUsername}
                  onChange={(e) => setTempUsername(e.target.value)}
                  className="input-text"
                  style={{ height: '32px', width: '120px', padding: '0 8px', fontSize: '13px', borderRadius: '8px' }}
                  maxLength={15}
                  required
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ width: '32px', height: '32px', padding: 0, borderRadius: '8px' }}>
                  <Check size={14} strokeWidth={3} />
                </button>
              </form>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: 600, fontSize: '18px', color: 'var(--text-primary)' }}>
                  {username}
                </span>
                <button 
                  onClick={() => setIsEditingUsername(true)}
                  className="profile-edit-btn"
                  title="Edit username"
                >
                  <Edit2 size={12} />
                </button>
              </div>
            )}
            
            {/* Pill badges row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span className="profile-level-badge">
                Lvl {currentLevel}
              </span>
              <span className="profile-status-badge">
                Active
              </span>
            </div>
          </div>

        </div>

        {/* Stats Summary Bubble */}
        <div style={{ textAlign: 'right', borderLeft: '1px solid var(--border-color)', paddingLeft: '18px' }}>
          <div className="profile-xp-value">{xpPoints}</div>
          <div className="text-muted" style={{ fontSize: '9px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginTop: '4px' }}>Total XP</div>
        </div>
      </div>

      {/* 2. Interactive Bio Section */}
      <div style={{ padding: '0 4px', marginTop: '-4px' }}>
        {isEditingBio ? (
          <form onSubmit={handleBioSave} style={{ display: 'flex', gap: '8px', width: '100%' }}>
            <input 
              type="text" 
              value={tempBio}
              onChange={(e) => setTempBio(e.target.value)}
              className="input-text"
              style={{ height: '38px', flex: 1, padding: '0 12px', fontSize: '13px', borderRadius: '10px' }}
              maxLength={60}
              required
              autoFocus
            />
            <button type="submit" className="btn-primary" style={{ width: '38px', height: '38px', padding: 0, borderRadius: '10px' }}>
              <Check size={14} strokeWidth={3} />
            </button>
          </form>
        ) : (
          <div 
            onClick={() => { setTempBio(bio); setIsEditingBio(true); }}
            style={{ 
              cursor: 'pointer', 
              fontStyle: 'italic', 
              fontSize: '13px', 
              color: 'var(--text-secondary)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              padding: '6px 8px',
              borderRadius: '8px',
              backgroundColor: 'rgba(0,0,0,0.015)',
              border: '1px dashed transparent',
              transition: 'border-color 0.2s ease, background-color 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-color)';
              e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.03)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'transparent';
              e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.015)';
            }}
            title="Click to edit bio status"
          >
            <span>"{bio}"</span>
            <Edit2 size={10} style={{ opacity: 0.6 }} />
          </div>
        )}
      </div>

      {/* 3. Instagram-Style Stats Columns */}
      <div className="card-premium" style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', padding: '16px 0', textAlign: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>{completedCount}</div>
          <div className="text-muted" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px', fontWeight: 600 }}>Completed</div>
        </div>
        
        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }} />
        
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
            <span>{streakCount}</span>
            <span style={{ fontSize: '14px' }}>🔥</span>
          </div>
          <div className="text-muted" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px', fontWeight: 600 }}>Day Streak</div>
        </div>
        
        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }} />
        
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent-brand)' }}>{getRankTitle(currentLevel)}</div>
          <div className="text-muted" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px', fontWeight: 600 }}>Creator Rank</div>
        </div>
      </div>

      {/* 4. Social Links List (Connected Channels) */}
      <div className="settings-group">
        <div className="section-title" style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)' }}>
          Connected Channels
        </div>
        
        {/* Instagram Row */}
        <div className="settings-row" style={{ padding: '10px 16px' }} onClick={() => editingPlatform !== 'instagram' && handleStartEditLink('instagram')}>
          <div className="settings-row-left">
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '8px', 
              backgroundColor: 'rgba(225, 48, 108, 0.1)', 
              color: '#E1306C', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              {/* Inline SVG for Instagram */}
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>Instagram</span>
          </div>
          <div className="settings-row-right" onClick={(e) => e.stopPropagation()}>
            {editingPlatform === 'instagram' ? (
              <form onSubmit={handleSaveLinkInline} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input 
                  type="text" 
                  value={linkInput} 
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="Username/URL"
                  className="input-text"
                  style={{ height: '28px', width: '120px', padding: '0 8px', fontSize: '12px', borderRadius: '6px' }}
                  required
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ width: '28px', height: '28px', padding: 0, borderRadius: '6px' }}>
                  <Check size={12} strokeWidth={3} />
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingPlatform(null)} 
                  className="profile-edit-btn" 
                  style={{ padding: '4px' }}
                >
                  <X size={12} />
                </button>
              </form>
            ) : socialLinks.instagram ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a 
                  href={socialLinks.instagram.startsWith('http') ? socialLinks.instagram : `https://instagram.com/${socialLinks.instagram}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: 'var(--accent-brand)', textDecoration: 'none', fontWeight: 600 }}
                >
                  {socialLinks.instagram.startsWith('http') ? 'View' : `@${socialLinks.instagram}`}
                </a>
                <button 
                  onClick={(e) => handleRemoveLink('instagram', e)}
                  style={{ background: 'none', border: 'none', color: '#FE2E4B', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleStartEditLink('instagram')}
                className="profile-level-badge" 
                style={{ borderStyle: 'dashed', cursor: 'pointer', background: 'none', padding: '2px 8px' }}
              >
                + Connect
              </button>
            )}
          </div>
        </div>

        {/* GitHub Row */}
        <div className="settings-row" style={{ padding: '10px 16px' }} onClick={() => editingPlatform !== 'github' && handleStartEditLink('github')}>
          <div className="settings-row-left">
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '8px', 
              backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)', 
              color: theme === 'dark' ? '#FFFFFF' : '#1A1A1E', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              {/* Inline SVG for GitHub */}
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>GitHub</span>
          </div>
          <div className="settings-row-right" onClick={(e) => e.stopPropagation()}>
            {editingPlatform === 'github' ? (
              <form onSubmit={handleSaveLinkInline} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input 
                  type="text" 
                  value={linkInput} 
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="Username/URL"
                  className="input-text"
                  style={{ height: '28px', width: '120px', padding: '0 8px', fontSize: '12px', borderRadius: '6px' }}
                  required
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ width: '28px', height: '28px', padding: 0, borderRadius: '6px' }}>
                  <Check size={12} strokeWidth={3} />
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingPlatform(null)} 
                  className="profile-edit-btn" 
                  style={{ padding: '4px' }}
                >
                  <X size={12} />
                </button>
              </form>
            ) : socialLinks.github ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a 
                  href={socialLinks.github.startsWith('http') ? socialLinks.github : `https://github.com/${socialLinks.github}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600 }}
                >
                  {socialLinks.github.startsWith('http') ? 'View' : `@${socialLinks.github}`}
                </a>
                <button 
                  onClick={(e) => handleRemoveLink('github', e)}
                  style={{ background: 'none', border: 'none', color: '#FE2E4B', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleStartEditLink('github')}
                className="profile-level-badge" 
                style={{ borderStyle: 'dashed', cursor: 'pointer', background: 'none', padding: '2px 8px' }}
              >
                + Connect
              </button>
            )}
          </div>
        </div>

        {/* WhatsApp Row */}
        <div className="settings-row" style={{ padding: '10px 16px' }} onClick={() => editingPlatform !== 'whatsapp' && handleStartEditLink('whatsapp')}>
          <div className="settings-row-left">
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '8px', 
              backgroundColor: 'rgba(37, 211, 102, 0.1)', 
              color: '#25D366', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              {/* Inline SVG for WhatsApp */}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ display: 'block' }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>WhatsApp</span>
          </div>
          <div className="settings-row-right" onClick={(e) => e.stopPropagation()}>
            {editingPlatform === 'whatsapp' ? (
              <form onSubmit={handleSaveLinkInline} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input 
                  type="text" 
                  value={linkInput} 
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="Number/Link"
                  className="input-text"
                  style={{ height: '28px', width: '120px', padding: '0 8px', fontSize: '12px', borderRadius: '6px' }}
                  required
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ width: '28px', height: '28px', padding: 0, borderRadius: '6px' }}>
                  <Check size={12} strokeWidth={3} />
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingPlatform(null)} 
                  className="profile-edit-btn" 
                  style={{ padding: '4px' }}
                >
                  <X size={12} />
                </button>
              </form>
            ) : socialLinks.whatsapp ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a 
                  href={socialLinks.whatsapp.startsWith('http') ? socialLinks.whatsapp : `https://wa.me/${socialLinks.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: '#25D366', textDecoration: 'none', fontWeight: 600 }}
                >
                  {socialLinks.whatsapp.startsWith('http') ? 'View' : 'Chat'}
                </a>
                <button 
                  onClick={(e) => handleRemoveLink('whatsapp', e)}
                  style={{ background: 'none', border: 'none', color: '#FE2E4B', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleStartEditLink('whatsapp')}
                className="profile-level-badge" 
                style={{ borderStyle: 'dashed', cursor: 'pointer', background: 'none', padding: '2px 8px' }}
              >
                + Connect
              </button>
            )}
          </div>
        </div>

        {/* Website Row */}
        <div className="settings-row" style={{ padding: '10px 16px' }} onClick={() => editingPlatform !== 'website' && handleStartEditLink('website')}>
          <div className="settings-row-left">
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '8px', 
              backgroundColor: 'rgba(16, 185, 129, 0.1)', 
              color: '#10B981', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              {/* Inline SVG for Globe */}
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>My Website</span>
          </div>
          <div className="settings-row-right" onClick={(e) => e.stopPropagation()}>
            {editingPlatform === 'website' ? (
              <form onSubmit={handleSaveLinkInline} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input 
                  type="text" 
                  value={linkInput} 
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="Website URL"
                  className="input-text"
                  style={{ height: '28px', width: '120px', padding: '0 8px', fontSize: '12px', borderRadius: '6px' }}
                  required
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ width: '28px', height: '28px', padding: 0, borderRadius: '6px' }}>
                  <Check size={12} strokeWidth={3} />
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingPlatform(null)} 
                  className="profile-edit-btn" 
                  style={{ padding: '4px' }}
                >
                  <X size={12} />
                </button>
              </form>
            ) : socialLinks.website ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a 
                  href={socialLinks.website.startsWith('http') ? socialLinks.website : `https://${socialLinks.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: '#10B981', textDecoration: 'none', fontWeight: 600 }}
                >
                  Visit
                </a>
                <button 
                  onClick={(e) => handleRemoveLink('website', e)}
                  style={{ background: 'none', border: 'none', color: '#FE2E4B', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleStartEditLink('website')}
                className="profile-level-badge" 
                style={{ borderStyle: 'dashed', cursor: 'pointer', background: 'none', padding: '2px 8px' }}
              >
                + Connect
              </button>
            )}
          </div>
        </div>

      </div>

      {/* 5. Account Settings Section */}
      <div className="settings-group">
        <div className="section-title" style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)' }}>
          Account Preferences
        </div>

        {/* Theme switch row */}
        <div className="settings-row" onClick={toggleTheme}>
          <div className="settings-row-left">
            <div style={{ color: 'var(--accent-brand)' }}><Moon size={18} /></div>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>Dark Theme</span>
          </div>
          <div className="settings-row-right">
            <span style={{ fontSize: '12px' }}>
              {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </span>
            <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
              <input 
                type="checkbox" 
                checked={theme === 'dark'} 
                onChange={toggleTheme} 
              />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>

        {/* Remove Photo row */}
        {avatarImage && (
          <div className="settings-row" onClick={() => setAvatarImage(null)}>
            <div className="settings-row-left">
              <div style={{ color: '#FE2E4B' }}><User size={18} /></div>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Remove Profile Photo</span>
            </div>
            <div className="settings-row-right">
              <ChevronRight size={16} />
            </div>
          </div>
        )}
      </div>

      {/* 6. Maintenance Group */}
      <div className="settings-group">
        <div className="section-title" style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)' }}>
          Maintenance & Reset
        </div>

        {/* Reset app data */}
        <div className="settings-row" onClick={handleResetConfirm}>
          <div className="settings-row-left">
            <div style={{ color: 'var(--accent-warning)' }}><RefreshCw size={18} /></div>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>Reset Application Data</span>
          </div>
          <div className="settings-row-right">
            <ChevronRight size={16} />
          </div>
        </div>
      </div>

      {/* 7. Sign Out Action Button */}
      <div style={{ marginTop: '12px' }}>
        <button
          onClick={() => {
            if (window.confirm("Do you want to log out? This is a local app, so logging out resets your session username.")) {
              setUsername('Developer User');
              alert("Logged out of session. Username reset to default.");
            }
          }}
          className="btn-secondary"
          style={{
            width: '100%',
            borderColor: 'rgba(254, 46, 75, 0.2)',
            color: '#FE2E4B',
            fontWeight: 600,
            backgroundColor: 'rgba(254, 46, 75, 0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <LogOut size={16} />
          Sign Out Session
        </button>
      </div>

    </div>
  );
};

export default ProfileTab;
