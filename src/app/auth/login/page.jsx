'use client'
import React, { useState } from 'react';
import '../forms.css';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import useUserStore from '../../store/useUserStore'
import { useRouter } from 'next/navigation';


function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message,setMessage]=useState('')
  const router = useRouter()
  const handleSubmit = async (event) => {
    try {
      event.preventDefault();

      const response = await fetch('http://localhost:3000/auth/login',{
        method:'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({email,password})
      })
      
      if(response.status == 200 || response.ok){
        const data= await response.json()
        localStorage.setItem("token", data.token);
        useUserStore.getState().setUser(data.user);
        setEmail('');
        setPassword('');
        router.push('/dashboard')
      }else{
        // alert('user not found or incorrect credentials')
        setMessage('Incorrect credentials, Try again')
      }

    } catch (error) {
      console.error(error)
      alert(error)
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
            <h2>Member Login</h2>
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
            <button type="submit" className="login-button">Sign In</button>
            {message && 
            <p style={{color:'red',marginTop:'10px',padding:'4px',background:'#f7f7f7'}}>{message}</p>
            }
            <div className="form-footer">
              <Link href="./signup">Register</Link>
            </div>
            {/* <div className="form-footer">
              <a href="#">Forgot Password?</a>
            </div> */}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;