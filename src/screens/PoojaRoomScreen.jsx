import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSun, FiCheckCircle } from 'react-icons/fi';
import './PoojaRoomScreen.css';

const PoojaRoomScreen = () => {
  const navigate = useNavigate();
  const [isFlickering, setIsFlickering] = useState(false);
  const [poojaStarted, setPoojaStarted] = useState(false);

  const deities = [
    { id: 1, name: 'Shiva', color: '#4A5568', icon: '🕉️' },
    { id: 2, name: 'Vishnu', color: '#3182CE', icon: '✋' },
    { id: 3, name: 'Murugan', color: '#38A169', icon: '🪷' },
    { id: 4, name: 'Amman', color: '#D53F8C', icon: '🌸' },
  ];

  const altarItems = [
    { id: 1, name: 'Lamp', icon: '🪔', count: 1 },
    { id: 2, name: 'Incense', icon: '🕯️', count: 3 },
    { id: 3, name: 'Flowers', icon: '🌺', count: 5 },
  ];

  useEffect(() => {
    const flicker = setInterval(() => {
      setIsFlickering(Math.random() > 0.7);
    }, 300);
    return () => clearInterval(flicker);
  }, []);

  const handleDeityClick = (deity) => {
    console.log(`Pooja for ${deity.name}`);
  };

  const handleStartPooja = () => {
    setPoojaStarted(true);
    setTimeout(() => setPoojaStarted(false), 2000);
  };

  return (
    <div className="pooja-room-container">
      <div className={`diya-background ${isFlickering ? 'flicker' : ''}`}>
        <div className="diya-icon">🪔</div>
      </div>

      <div className="pooja-content">
        <div className="altar-card">
          <h2 className="altar-title">My Pooja Altar</h2>
          <div className="altar-grid">
            {deities.map(deity => (
              <div
                key={deity.id}
                className="deity-card"
                onClick={() => handleDeityClick(deity)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleDeityClick(deity)}
              >
                <div className="deity-icon" style={{ color: deity.color }}>
                  {deity.icon}
                </div>
                <span className="deity-name">{deity.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="items-card">
          <h2 className="items-title">Altar Items</h2>
          <div className="items-grid">
            {altarItems.map(item => (
              <div key={item.id} className="item-card">
                <div className="item-icon">{item.icon}</div>
                <span className="item-name">{item.name}</span>
                <span className="item-count">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="start-card">
          <div className="start-content">
            <div className="start-icon">
              <FiSun color="#FF6B35" size={24} />
            </div>
            <h2 className="start-title">Begin Morning Pooja</h2>
            <button
              className={`start-button ${poojaStarted ? 'active' : ''}`}
              onClick={handleStartPooja}
            >
              {poojaStarted ? (
                <><FiCheckCircle /> Pooja Started!</>
              ) : (
                'Start Pooja'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoojaRoomScreen;