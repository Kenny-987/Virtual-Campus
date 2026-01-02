'use client'
import React, { useEffect, useState } from 'react';
import { Users, Search, Filter, Calendar, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import './clubs.css'
import useUserStore from '../store/useUserStore'
const ClubsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [token, setToken] = useState(null);
  const [clubs,setClubs] = useState([])
  const [members,setMembers] = useState([])
  const router = useRouter();
  const user = useUserStore((state) => state.user);

useEffect(()=>{
  const fetchClubs = async () => {
    const response = await fetch('http://localhost:3000/clubs');
    if (response.ok){
      const data = await response.json();
      setClubs(data);
      console.log(data);
      
    }
  }
  
  const clubMembers = async () => {
    try {
      const response = await fetch('http://localhost:3000/clubs/members',{
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(response.ok) {
        const data = await response.json();
       setMembers(data);
       
      }
    } catch (error) {
      console.error('Error fetching club members:', error);
    }

  
  }
  clubMembers()
  fetchClubs();
  setToken(localStorage.getItem('token'));
},[])

const clubsWithJoinStatus = clubs.map(club => ({
  ...club,
  isJoined: members.some(
    member => member.club_id === club.id && member.user_id === user?.id
  )
}));

const filteredClubs = clubsWithJoinStatus.filter(club => {
  return selectedCategory.toLowerCase() === "all" ||
         club.category?.toLowerCase() === selectedCategory.toLowerCase();
});
  const categories = [
    { id: 'all', name: 'All Clubs', count: clubs.length },
    { id: 'academic', name: 'Academic',count: clubs.filter(club => club.category?.toLowerCase() === 'academic').length },
    { id: 'cultural', name: 'Cultural', count: clubs.filter(club => club.category?.toLowerCase() === 'cultural').length },
    { id: 'sports', name: 'Sports', count: clubs.filter(club => club.category?.toLowerCase() === 'sports').length },
  ];


  const handleJoinClub = (clubId) => {

    try {
      const response = fetch(`http://localhost:3000/clubs/join`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ club_id:clubId,role:'member' })
      });
      if(response.ok){
        console.log('Club joined successfully');
        
      }
    } catch (error) {
      console.error('Error joining club:', error);
    }
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="title">Campus Clubs & Societies</h1>
        <p className="subtitle">Connect with like-minded students and explore your interests</p>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'all' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Clubs ({clubs.length})
        </button>
      </div>

      {/* Search and Filter */}
      <div className="filter-section">
        
        <div className="category-filter">
          <Filter size={16} className="filter-icon" />
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name} ({category.count})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="clubs-grid">
        {filteredClubs.map(club => (
          <div onClick={()=>router.push(`/clubs/club/${club.id}`)} key={club.id} className="club-card">
            <div className="club-header">
              <div className="club-icon">
                <Image src={club.image_url} alt={`${club.name} logo`} width={60} height={60} style={{ borderRadius: '12px' }} unoptimized/>  
                {club.image}
              </div>
              <div className="club-info">
                <h3 className="club-name">{club.name}</h3>
                <div className="club-meta">
                  <Users size={14} />
                  <span className="member-count">{club.memberCount} members</span>
                </div>
              </div>
              {token && !club.isJoined && (
  <button 
    className="join-button"
    onClick={(e) => {
      e.stopPropagation(); // Prevent card click
      handleJoinClub(club.id);
    }}
  >
    Join
  </button>
)}

{token && club.isJoined && (
  <button 
    className="joined-button"
    disabled
  >
    Joined
  </button>
)}
              
            </div>
            
            <p className="club-description">{club.description}</p>
            
            <div className="club-footer">
              <span className="category-tag">{club.category}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredClubs.length === 0 && (
        <div className="no-results">
          <p>No clubs found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default ClubsPage;