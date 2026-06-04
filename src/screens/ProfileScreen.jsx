import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiStar, FiArchive, FiSun, FiSettings, FiBell, FiHelpCircle, FiLogOut } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import './ProfileScreen.css';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { user, karma } = useSelector(state => state);
  const [avatarError, setAvatarError] = React.useState(false);

  const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjRjlGOUZBIj48Y2lyY2xlIGN4PSI0MCIgY3k9IjQwIiByPSIzMCIgZmlsbD0iIzIyODIzQyIvPjxwYXRoIGQ9Ik0xOCA0aDZ2NkgyMFY0SDE0VjNoLTZINC42NSAyMFY0SDE0VjRoLTZ6IiBmaWxsPSIjNUI1RjVGIi8+PC9zdmc+';

  const handleAvatarError = () => {
    setAvatarError(true);
  };

  const avatarSrc = user.avatarUrl && !avatarError ? user.avatarUrl : defaultAvatar;
  
  const menuItems = [
    { key: 'onboarding', icon: FiUser, label: 'Edit Profile', color: '#3182CE' },
    { key: 'karma', icon: FiStar, label: 'Karma History', color: '#8B5CF6' },
    { key: 'inventory', icon: FiArchive, label: 'Inventory', color: '#10B981' },
    { key: 'vows', icon: FiSun, label: 'Active Vows', color: '#FF6B35' },
    { key: 'settings', icon: FiSettings, label: 'Settings', color: '#6B7280' },
    { key: 'notifications', icon: FiBell, label: 'Notifications', color: '#EF4444' },
    { key: 'support', icon: FiHelpCircle, label: 'Support & Help', color: '#14B8A6' },
  ];

  const handleLogout = () => {
    console.log('Logout');
  };

  return (
    <div className="profile-container">
      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="avatar">
              <img
                src={avatarSrc}
                alt="Profile"
                onError={handleAvatarError}
              />
            </div>
            <h2 className="name">{user.name || 'Devotee Sharma'}</h2>
            <p className="email">{user.email || 'devotee@example.com'}</p>
            <div className="stats-container">
              <div className="stat-item">
                <span className="stat-number">45</span>
                <span className="stat-label">Days</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{karma.total}</span>
                <span className="stat-label">Karma</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Vows</span>
              </div>
            </div>
          </div>
        </div>

        <div className="menu-card">
          <h3 className="menu-title">Account</h3>
          <div className="menu-list">
            {menuItems.map(item => (
              <div key={item.key} className="menu-item" onClick={() => navigate(`/${item.key}`)}>
                <div className="menu-icon" style={{ color: item.color }}>
                  <item.icon size={20} />
                </div>
                <span className="menu-label">{item.label}</span>
                <span className="menu-chevron">›</span>
              </div>
            ))}
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <FiLogOut size={16} color="#EF4444" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;