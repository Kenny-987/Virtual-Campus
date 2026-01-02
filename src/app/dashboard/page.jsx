'use client'
import React, { use, useState } from 'react';
import { Bell, Calendar, BookOpen, Users, MessageCircle, Settings, User, Home, GraduationCap, Clock, ChevronRight } from 'lucide-react';
import Overview from './dashcomponents/Overview';
import Assignments from './dashcomponents/assignments/Assignments';
import Clubs from './dashcomponents/Clubs/Clubs';
import './dash.css';
import useUserStore from '../store/useUserStore'
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const user = useUserStore((state) => state.user);

console.log(user);

  const navigationItems = [
    { id: 'overview', icon: Home, label: 'Overview' },
    { id: 'assignments', icon: BookOpen, label: 'Assignments' },
    { id: 'clubs', icon: Calendar, label: 'My Clubs' },
    // { id: 'settings', icon: Settings, label: 'Settings' }
  ];

const handleTabChange = (tabId) => {
  setActiveTab(tabId);
}

  return (
    <div className="dashboard">
      {/* Header ssection for dashboard page*/}
      <header className="header">
        <div className="header-left">
          <div className="cap">
            <GraduationCap size={24} color="white" />
          </div>
          <div className="header-info">
            <h1 className="header-title">Campus Portal</h1>
            <p className="header-subtitle">Spring 2025</p>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <div className="user-avatar">{user?.fullname[0]}</div>
            <div className="user-details">
              <div className="user-name">{user?.fullname}</div>
              <div className="user-program">Information Technology</div>
            </div>
          </div>
        </div>
      </header>

      <div className="main-layout">
        {/* Sidebar navigation bar */}
        <nav className="sidebar">
          {navigationItems.map(item => (
            <div
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              
            >
              <item.icon size={20} />
              <span className="nav-label">{item.label}</span>
            </div>
          ))}
        </nav>

        {/* Main Content section, renders content dynanmically*/}
        <main className="main-content">
          {activeTab === 'overview' && <Overview user={user}/>}
          {activeTab === 'assignments' && <Assignments />}
          {activeTab === 'clubs' && <Clubs />}

        </main>
      </div>
    </div>
  );
};

export default Dashboard;