'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const router = useRouter();
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await fetch('http://localhost:3000/clubs/userclubs',{
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setClubs(data);
          console.log(data);
        } else {
          console.error('Failed to fetch clubs');
        }
      } catch (error) {
        console.error('Error fetching clubs:', error);
      }
    };

    fetchClubs();
  }, []);

const handleExit = async(clubid)=>{
  try {
     const response = await fetch(`http://localhost:3000/clubs/exit/${clubid}`,{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  });
  if (response.ok) {
    const data = await response.json();
    setClubs(data);
    console.log(data);
  } else {
    console.error('Failed to fetch clubs');
  }
} catch (error) {
  console.error('Error fetching clubs:', error);
}
}

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="title">Campus Clubs & Societies</h1>
        <p className="subtitle">View your clubs</p>
      </div>


      {/* Clubs Grid */}
      <div className="clubs-grid">
        {clubs.length >0 && clubs.map(club => (
          <div onClick={()=>router.push(`/clubs/club/${club.id}`)} key={club.id} className="club-card">
            <div className="club-header">
              <div className="club-icon">
                <Image src={club.image_url} alt={`${club.name} logo`} width={60} height={60} style={{ borderRadius: '12px' }} unoptimized/>  
                {club.image}
              </div>
              <div className="club-info">
                <h3 className="club-name">{club.name}</h3>
              </div>
            </div>
          <button onClick={()=>handleExit(club.id)}>Exit Club</button>
            <p className="club-description">{club.description}</p>
            
            <div className="club-footer">
              <span className="category-tag">{club.category}</span>
            </div>
          </div>
        ))}
      </div>

      {clubs.length === 0 && (
        <div className="no-results">
          <p>No clubs found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}

export default Clubs