'use client'
import React, { useState } from 'react';
import '../forms.css';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faIdBadge, faLock, faUser} from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


function Register() {
  const [fullname,setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [college_id, setCollegeId] = useState('');
  const [password, setPassword] = useState('');
  const [message,setMessage]=useState('')
  const role = 'student'
  const router = useRouter()
  const handleSubmit = async (event) => {
    try {
      event.preventDefault();

    const response = await fetch('http://localhost:3000/auth/register',{
      method:'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({fullname,email,college_id,password,role})
    })
    
    if(response.status == 200 || response.ok){
      const data= await response.json()
      router.push('/dashboard')
      setEmail('');
      setPassword('');
    }
    else{
      const data= await response.json()
      setMessage(data.error)
    }
  
    } catch (error) {
      console.error(error)
    }
    
  };
  const [fullnameError, setFullnameError] = useState('');

  const handleFullnameChange = (e) => {
    const value = e.target.value;
    const nameRegex = /^[a-zA-Z\s]*$/;

    setFullname(value);

    if (!nameRegex.test(value) && value !== '') {
      setFullnameError('Full name must contain only letters');
    } else {
      setFullnameError('');
    }
  };
  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side: Branding & Welcome Message */}
        <div className="login-branding">
          <div className="branding-content">
            {/* You can place your college logo here */}
            
          <Image
            src="/appimgs/polytech.png"
            width={150}
            height={150}
            alt="college logo"
          />
            <h1>Virtual Campus</h1>
            <p>Welcome to the digital heart of our college. Please log in to continue.</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="login-form-wrapper">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Registration</h2>

            <div className="input-group">
      <label htmlFor="fullname">Full name</label>
      <div className="input-with-icon">
        <FontAwesomeIcon icon={faUser} />
        <input
          type="text"
          id="fullname"
          placeholder="John Doe"
          value={fullname}
          onChange={handleFullnameChange}
          required
        />
      </div>
      {fullnameError && <span className="error-message">{fullnameError}</span>}
    </div>

            <div className="input-group">
              <label htmlFor="id">College ID</label>
              <div className="input-with-icon">
                <FontAwesomeIcon icon={faIdBadge}/>
                <input
                  type="text"
                  id="id"
                  placeholder="Staff or Student ID number"
                  value={college_id}
                  onChange={(e) => setCollegeId(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                {/* SVG Icon for Email */}
                <FontAwesomeIcon icon={faEnvelope}/>
                <input
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                {/* SVG Icon for Lock/Password */}
                <FontAwesomeIcon icon={faLock}/>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="login-button">Register</button>
            {message && 
            <p style={{color:'red',marginTop:'10px',padding:'4px',background:'#f7f7f7'}}>{message}</p>
            }
            <div className="form-footer">
              <Link href="./login">Login</Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;