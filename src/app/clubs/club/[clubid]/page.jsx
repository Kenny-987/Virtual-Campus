'use client'
import React, { useEffect, useState } from 'react';
import './clubpage.css';
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
const ClubPage = () => {
  const {clubid} = useParams()
  const [selectedImage, setSelectedImage] = useState(null);
  const [clubData, setClubData] = useState(null);
  const [token, setToken] = useState(null);
  const router = useRouter();
  const [isMember, setIsMember] = useState(false);

useEffect(() => {
  const checkMembershipStatus = async () => {
    console.log('Checking membership status for club:', clubid);
    try {
      const response = await fetch(`http://localhost:3000/clubs/membership/${clubid}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setIsMember(data);
      } else {
        console.error('Failed to check membership status');
      }
    } catch (error) {
      console.error('Error checking membership status:', error);
    }
  };
  if(token){
    checkMembershipStatus();
  }
},[token])
  
  useEffect(()=>{
    setToken(localStorage.getItem('token'));
    const fetchClubData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/clubs/club/${clubid}`);
        if (response.ok) {
          const data = await response.json();
          setClubData(data);
          console.log(data);
          
        } else {
          console.error('Failed to fetch club data');
        }
      } catch (error) {
        console.error('Error fetching club data:', error);
      }
    };
    //check membership status
   
    fetchClubData();
    
  },[])



const handleJoin = async () => {}

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };


  if(!clubData) {
    return <div>...Loading</div>
  }

  return (
    <div className="club-page">
  <header className="club-header">
    <div className="club-hero">
      <div className="club-logo-container">
        <img
          src={clubData?.image_url}
          alt={`${clubData?.name} logo`}
          className="club-logo"
        />
        <div className="club-overlay"></div>
        <div className="club-title-section">
          <h1 className="club-title">{clubData?.name} Club</h1>
        {/* <button>View Gallery</button> */}
        </div>
      </div>
    </div>
  </header>

{!isMember && 
<button className="join-button" onClick={() => handleJoin}>
    Join Club
</button>
 }
  


  <div className="club-content">
           <section className="club-about">
          <h2>About Our Club</h2>
          <p className="club-description">{clubData.description}</p> 
          </section>
          <div className="club-meta">
        <section className="lecturer-section">
          <h2>Lecturer in Charge</h2>
          <div className="lecturer-card">
            <div className="lecturer-info">
              <h3 className="lecturer-name">{clubData.lecturer}</h3>
              <a href={`mailto:${clubData.lecturer_email}`} className="lecturer-email">
                {clubData.lecturer_email}
              </a>
            </div>
          </div>
        </section>
          </div>
  </div>
    <h3 className='posts-title'>Announcements and posts</h3>
  <div className="posts-container">
      {clubData[0].map((post) => (
        <div className="post-card" key={post.post_id}>
          {/* {post.image_url && (
            <img className="post-image" src={post.image_url} alt={post.title} />
          )} */}
          <div className="post-content">
            <div className="post-header">
              <h2 className="post-title">{post.title}</h2>
              <span
                className={`post-visibility ${
                  post.visibility === "public" ? "public" : "internal"
                }`}
              >
                {post.visibility.toUpperCase()}
              </span>
            </div>
            <p className="post-text">{post.content}</p>

            <div className="post-meta">
              {post.location && (
                <p>
                  <strong>📍 Location:</strong> {post.location}
                </p>
              )}
              {post.event_start_time && (
                <p>
                  <strong>🗓 Start:</strong>{" "}
                  {new Date(post.event_start_time).toLocaleDateString()}
                </p>
              )}
              {post.event_end_time && (
                <p>
                  <strong>⏳ End:</strong>{" "}
                  {new Date(post.event_end_time).toLocaleDateString()}
                </p>
              )}
            </div>

            <p className="post-date">
              Posted on: {new Date(post.created_at).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
    </div>

  );
};

export default ClubPage;