import React from 'react';
import './StreakTracker.css';

const StreakTracker = ({ days = 21 }) => {
  const renderDayCircles = () => {
    return Array.from({ length: 21 }, (_, index) => {
      const isCompleted = index < days;
      const isToday = index === days - 1;
      
      return (
        <div key={index} className="day-wrapper">
          <div
            className={`circle ${isCompleted ? 'completed' : ''} ${isToday ? 'today-circle' : ''}`}
          >
            {isCompleted && <span className="circle-text">✓</span>}
          </div>
          <span className="day-label">{index + 1}</span>
        </div>
      );
    });
  };

  return (
    <div className="streak-tracker">
      <div className="streak-content">
        <h3 className="title">Nesikadam Vow</h3>
        <p className="subtitle">21-Day Devotional Streak</p>
        <div className="streak-container">
          {renderDayCircles()}
        </div>
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-number">{days}/21</span>
            <span className="stat-label">Days Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{Math.round((days / 21) * 100)}%</span>
            <span className="stat-label">Progress</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreakTracker;