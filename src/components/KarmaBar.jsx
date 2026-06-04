import React, { useEffect, useRef } from 'react';
import './KarmaBar.css';

const KarmaBar = ({ karma = 0 }) => {
  const progress = Math.min(karma / 1000, 1);
  const progressRef = useRef(null);

  const getKarmaLevel = (karma) => {
    if (karma >= 1000) return { label: 'Siddha', color: '#8B5CF6' };
    if (karma >= 501) return { label: 'Sadhaka', color: '#10B981' };
    if (karma >= 101) return { label: 'Devotee', color: '#3B82F6' };
    return { label: 'Seeker', color: '#F59E0B' };
  };

  const level = getKarmaLevel(karma);

  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.width = `${progress * 100}%`;
    }
  }, [progress]);

  return (
    <div className="karma-bar">
      <div className="karma-header">
        <span className="karma-title">Karma Level</span>
        <span className="karma-level" style={{ color: level.color }}>
          {level.label}
        </span>
      </div>
      <div className="karma-progress-container">
        <div
          ref={progressRef}
          className="karma-progress-bar"
          style={{ backgroundColor: level.color }}
        ></div>
      </div>
      <div className="karma-text">
        {karma} / 1000
      </div>
    </div>
  );
};

export default KarmaBar;