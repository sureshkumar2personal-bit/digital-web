import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiArrowRightCircle } from 'react-icons/fi';
import Avatar3D from '../components/Avatar3D.jsx';
import ModelErrorBoundary from '../components/ModelErrorBoundary.jsx';
import KarmaBar from '../components/KarmaBar.jsx';
import StreakTracker from '../components/StreakTracker.jsx';
import MiniGame from '../components/MiniGame.jsx';
import './HomeScreen.css';

const HomeScreen = () => {
  const navigate = useNavigate();
  const { user, karma } = useSelector(state => state);
  const [use3DAvatar, setUse3DAvatar] = React.useState(true);
  const [modelError, setModelError] = React.useState(false);

  const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjRjlGOUZBIj48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIzMCIgZmlsbD0iIzIyODIzQyIvPjxwYXRoIGQ9Ik0xMiA0aDZ2NkgyMFY0SDE0VjNoLTZINC42NSAyMFY0SDE0VjRoLTZ6IiBmaWxsPSIjNUI1RjVGIi8+PC9zdmc+';

  const modelPath = '/boy.glb';

  const quickActions = [
    { title: 'Daily Pooja', path: '/pooja-room', color: '#FF6B35' },
    { title: 'Festival Calendar', path: '/festival', color: '#E11D48' },
    { title: 'Store', path: '/store', color: '#8B5CF6' },
    { title: 'Pilgrimage', path: '/pilgrimage', color: '#10B981' },
  ];

  const handleModelError = () => {
    setModelError(true);
  };

  return (
    <div className="home-container">
      <div className="home-content">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="avatar-wrapper">
            <div className="avatar">
              <ModelErrorBoundary onError={handleModelError} fallback={
                <img src={defaultAvatar} alt="Avatar" className="avatar-img" />
              }>
                {use3DAvatar && !modelError ? (
                  <Avatar3D modelPath={modelPath} size={120} />
                ) : (
                  <img src={defaultAvatar} alt="Avatar" className="avatar-img" />
                )}
              </ModelErrorBoundary>
              <button
                className="avatar-toggle"
                onClick={() => {
                  setUse3DAvatar(!use3DAvatar);
                  setModelError(false);
                }}
                title={use3DAvatar ? 'Switch to 2D' : 'Switch to 3D'}
              >
                {use3DAvatar ? '3D' : '2D'}
              </button>
            </div>
          </div>
          <h1 className="welcome-title">
            Welcome, {user.name || 'Devotee'}!
          </h1>
          <p className="welcome-subtitle">
            Begin your spiritual journey today
          </p>
        </div>

        {/* Karma Bar */}
        <KarmaBar karma={karma.total} />

        {/* Streak Tracker */}
        <StreakTracker />

        {/* Quick Actions */}
        <div className="quick-actions">
          {quickActions.map((action, i) => (
            <div
              key={i}
              className="action-card"
              onClick={() => navigate(action.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigate(action.path)}
            >
              <div className="action-icon" style={{ backgroundColor: action.color + '20', color: action.color }}>
                <FiArrowRightCircle size={24} />
              </div>
              <span className="action-text">{action.title}</span>
            </div>
          ))}
        </div>

        {/* Mini Game */}
        <MiniGame />

        {/* Inspirational Quote */}
        <div className="quote-card">
          <p className="quote-text">
            "The soul is neither born, and nor does it die"
          </p>
          <p className="quote-author">― Bhagavad Gita</p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
