import React from 'react';
import { Routes, Route, useLocation, NavLink } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { FiHome, FiSun, FiCalendar, FiShoppingBag, FiMapPin, FiUser } from 'react-icons/fi';
import HomeScreen from './src/screens/HomeScreen.jsx';
import PoojaRoomScreen from './src/screens/PoojaRoomScreen.jsx';
import FestivalScreen from './src/screens/FestivalScreen.jsx';
import StoreScreen from './src/screens/StoreScreen.jsx';
import PilgrimageScreen from './src/screens/PilgrimageScreen.jsx';
import ProfileScreen from './src/screens/ProfileScreen.jsx';
import './App.css';

const routes = [
  { path: '/', name: 'Home', icon: FiHome, component: HomeScreen, exact: true },
  { path: '/pooja-room', name: 'PoojaRoom', icon: FiSun, component: PoojaRoomScreen },
  { path: '/festival', name: 'Festival', icon: FiCalendar, component: FestivalScreen },
  { path: '/store', name: 'Store', icon: FiShoppingBag, component: StoreScreen },
  { path: '/pilgrimage', name: 'Pilgrimage', icon: FiMapPin, component: PilgrimageScreen },
  { path: '/profile', name: 'Profile', icon: FiUser, component: ProfileScreen },
];

function App() {
  const location = useLocation();

  return (
    <div className="app">
      <div className="app-content">
        <TransitionGroup component={null}>
          <CSSTransition key={location.key} timeout={200} classNames="fade">
            <Routes location={location}>
              {routes.map((route) => (
                <Route key={route.path} path={route.path} element={<route.component />} />
              ))}
            </Routes>
          </CSSTransition>
        </TransitionGroup>
      </div>

      <nav className="bottom-nav">
        {routes.map((route) => (
          <NavLink key={route.path} to={route.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <route.icon size={22} className="nav-icon" />
            <span className="nav-label">{route.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default App;