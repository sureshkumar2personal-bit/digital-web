import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PilgrimageScreen.css';

const PilgrimageScreen = () => {
  const navigate = useNavigate();
  
  const destinations = [
    { id: 1, name: 'Tirupati', progress: 0.3, icon: '⛰️', color: '#FF6B35' },
    { id: 2, name: 'Madurai Meenakshi', progress: 0.0, icon: '🏛️', color: '#E11D48' },
    { id: 3, name: 'Rameswaram', progress: 0.0, icon: '🕉️', color: '#3B82F6' },
    { id: 4, name: 'Palani Murugan', progress: 0.0, icon: '🪷', color: '#10B981' },
  ];

  const handleStartPilgrimage = (dest) => {
    console.log(`Start pilgrimage to ${dest.name}`);
  };

  return (
    <div className="pilgrimage-container">
      <div className="pilgrimage-content">
        <h1 className="pilgrimage-title">Digital Pilgrimage</h1>
        <p className="pilgrimage-subtitle">
          Complete ritual activities to advance toward your sacred destination
        </p>
        <div className="destinations-list">
          {destinations.map(dest => (
            <div key={dest.id} className="destination-card">
              <div className="destination-inner">
                <div className="destination-header">
                  <span className="temple-icon">{dest.icon}</span>
                  <h2 className="destination-name">{dest.name}</h2>
                </div>
                <p className="distance">432 km away</p>
                <div className="progress-bar-container">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${dest.progress * 100}%` }}
                  ></div>
                </div>
                <div className="milestones">
                  {[0.25, 0.5, 0.75, 1.0].map((milestone) => (
                    <div
                      key={milestone}
                      className={`milestone ${dest.progress >= milestone ? 'complete' : ''}`}
                    ></div>
                  ))}
                </div>
                <button
                  className="start-button"
                  onClick={() => handleStartPilgrimage(dest)}
                >
                  Start Pilgrimage
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PilgrimageScreen;