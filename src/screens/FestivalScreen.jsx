import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FestivalScreen.css';

const FestivalScreen = () => {
  const navigate = useNavigate();
  
  const festivals = [
    {
      id: 1,
      name: 'Ekadasi',
      date: '15/5/2026',
      deity: 'Vishnu',
      color: '#3182CE',
    },
    {
      id: 2,
      name: 'Karthigai Deepam',
      date: '18/11/2026',
      deity: 'Shiva',
      color: '#4A5568',
    },
    {
      id: 3,
      name: 'Thai Pongal',
      date: '14/1/2027',
      deity: 'Surya',
      color: '#F59E0B',
    },
  ];

  const handleDoPooja = (festival) => {
    console.log(`Do pooja for ${festival.name}`);
  };

  return (
    <div className="festival-container">
      <div className="festival-content">
        {festivals.map(festival => (
          <div key={festival.id} className="festival-card" onClick={() => handleDoPooja(festival)}>
            <div className="festival-inner">
              <div className="festival-header">
                <div
                  className="deity-icon"
                  style={{ backgroundColor: festival.color }}
                >
                  🕉️
                </div>
                <div className="info">
                  <h2 className="festival-name">{festival.name}</h2>
                  <p className="festival-date">{festival.date}</p>
                </div>
              </div>
              <div className="festival-footer">
                <span className="deity-tag">{festival.deity}</span>
                <button
                  className="do-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDoPooja(festival);
                  }}
                >
                  Do This Pooja Today
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FestivalScreen;