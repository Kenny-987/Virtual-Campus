'use client';
import React,{useState} from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faClose, faUser, faBell } from '@fortawesome/free-solid-svg-icons';
import './Navbar.css'
import useUserStore from '../store/useUserStore';
import FetchUser from '../hooks/useFetchUser'
const Navbar = () => {
  const user = useUserStore((state) => state.user);
const isAuthenticated = useUserStore((state) => state.isAuthenticated);


  return (
    <nav className='navigation'>
      <FetchUser/>
      <div className="logo">
        virtualcampus
      </div>
      <ul className="links">
        <li className="link"><Link href='/'>Home</Link></li>
        <li className="link"><Link href='/explore'>Explore</Link></li>
        <li className="link"><Link href="/clubs">Clubs</Link></li>
        <li className="link"><Link href='/calendar'>Calendar</Link></li>
      </ul>
      {!isAuthenticated?    <div className="join">
          <Link className='join-btn login' href='/auth/login'>Login</Link>
          <Link className = "join-btn register"href='/auth/signup'>Register</Link>
        </div>:
        <div className="dashlink">
          <Link className='join-btn login' href='/dashboard'><FontAwesomeIcon icon={faUser}/> Dashboard</Link>
        </div>
        
    }
   

    </nav>
  );
};

export default Navbar;

{/* <div className="logo"><Link href='/'>varsitysteps</Link></div>
<div className="mobile-menu-icons">

<button className='showmenu' onClick={()=>{ setMobileNav(!mobileNav);setShowDash(false) }}>
  <FontAwesomeIcon icon={faBars}/>
</button>
</div>


<ul className={`links-parent ${mobileNav ? 'mobile' : ''}`}>
  <div className="link-close" onClick={()=>{
    setMobileNav(false)
  }}><FontAwesomeIcon icon={faClose}/></div>
  <li><Link href="/" onClick={() => setMobileNav(!mobileNav)}>Home</Link></li>
  {/* <li><Link href='/posts'>Explore</Link></li> */}
  // <li><Link href='/tutoring'>Tutors</Link></li>
  // <li><Link href='/institutions'>Institutions</Link></li>
  // <li><Link href='/thearena'>Quizzes</Link></li>
  // <li><Link href="/about" onClick={() => setMobileNav(!mobileNav)}>About</Link></li>
  {/* <li><Link href="/support" onClick={() => setMobileNav(!mobileNav)}>Support Us</Link></li>s */}
//   <li><Link href="/contact" onClick={() => setMobileNav(!mobileNav)}>Contact</Link></li>
  
//   {isAuthenticated == true && userData ? <div className="dashIcon">
//   <button className="showdash-widescreen" onClick={()=>setShowDash(!showDash)} >
//   {userData.role_name.includes("student")?<Link href="/dashboard"><FontAwesomeIcon icon={faUser}/></Link>:<Link href="/tutordashboard"><FontAwesomeIcon icon={faUser}/></Link>}
// </button>
// {isAuthenticated == true && userData && <button onClick={()=>setShowNotifications(true)} className='notification-icon'><FontAwesomeIcon icon={faBell}/><span>{notificationCount>0?notificationCount:''}</span></button>}

//   </div> : <div className="login-btn">
//     <button><Link href="/auth/login" onClick={() => setMobileNav(!mobileNav)}>Login</Link></button>
//     <button><Link href="/auth/signup" onClick={() => setMobileNav(!mobileNav)}>Register</Link></button>
//   </div> }
// </ul> */}