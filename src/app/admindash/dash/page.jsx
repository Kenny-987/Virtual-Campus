'use client'
import React, { useState, useEffect } from 'react';
import { Calendar, Users, BookOpen, TrendingUp, Plus, Edit2, Trash2, Search, Bell, Settings, LogOut, Ticket } from 'lucide-react';
import Students from './components/students'
import Events from './components/events'
import Notices from './components/notices'
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const CollegeAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
    const [events,setEvents]=useState([])
    const [students,setStudents]=useState([])
  
//   const [events, setEvents] = useState([
//     { id: 1, title: 'Spring Career Fair', date: '2025-03-15', time: '10:00 AM', location: 'Main Hall', description: 'Annual career fair with 50+ companies', attendees: 245 },
//     { id: 2, title: 'Alumni Networking Night', date: '2025-03-22', time: '6:00 PM', location: 'Student Center', description: 'Network with successful alumni', attendees: 89 },
//     { id: 3, title: 'Research Symposium', date: '2025-04-05', time: '9:00 AM', location: 'Science Building', description: 'Student research presentations', attendees: 156 }
//   ]);
  
useEffect(()=>{
    const fetchData = async()=>{

        try {
            const studentresponse = await fetch('http://localhost:3000/admin/students',{
                method:'GET',
                headers: {
                    'Content-Type': 'application/json'
                  },
            })
            const data = await studentresponse.json()
            setStudents(data)
            console.log('====================================');
            console.log(data);
            console.log('====================================');
        } catch (error) {
            console.error(error)
        }
    
    }



        const fetchEvents = async()=>{
            
            try {
                const studentresponse = await fetch('http://localhost:3000/admin/events',{
                    method:'GET',
                    headers: {
                        'Content-Type': 'application/json'
                      },
                })
                const data = await studentresponse.json()
                setEvents(data)
                console.log('====================================');
                console.log(data);
                console.log('====================================');
            } catch (error) {
                console.error(error)
            }finally{
            
            }
        
        }

    fetchEvents()
  
    fetchData()
},[])


const generatePDF = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(16);
    doc.text(`Total Users report: ${students.length}`, 14, 20);

    // Table
    autoTable(doc, {
      startY: 30,
      head: [["#", "Name", "Email", "Student ID","Course"]],
      body: students.map((u, i) => [i + 1, u.fullname, u.email,u.college_id, u.course]),
    });

    doc.save("users.pdf");
  };
  const generateEvents = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(16);
    doc.text(`Total Users report: ${events.length}`, 14, 20);

    const formatdate = (date)=>{
        const utcDate = new Date(date);
        const sastTime = utcDate.toLocaleString('en-ZA', {
          timeZone: 'Africa/Johannesburg'
        });
    
        return sastTime
    }
    // Table
    autoTable(doc, {
      startY: 30,
      head: [["#", "Title", "Location","Description","Date"]],
      body: events.map((u, i) => [i + 1, u.title, u.location,u.description, formatdate(u.event_date)]),
    });

    doc.save("events.pdf");
  };
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');


  const stats = {
    totalStudents: students?.length||0,
    totalEvents: events?.length||0,
   
  };
  return (
    <div style={{
      minHeight: '100vh',
      background: '#ef4444',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: '#ef4444',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}>
            CA
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#2d3748' }}>Virtual Campus Admin</h1>
            <p style={{ margin: 0, fontSize: '0.875rem', color: '#718096' }}>Management Dashboard</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Bell size={20} style={{ color: '#718096', cursor: 'pointer' }} />
          <Settings size={20} style={{ color: '#718096', cursor: 'pointer' }} />
          <LogOut size={20} style={{ color: '#718096', cursor: 'pointer' }} />
        </div>
      </header>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)' }}>
        {/* Sidebar */}
        <nav style={{
          width: '280px',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '2rem 0',
          boxShadow: '8px 0 32px rgba(0, 0, 0, 0.1)'
        }}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'students', label: 'Students', icon: Users },
            { id: 'events', label: 'Events', icon: Calendar },

          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: '100%',
                padding: '1rem 2rem',
                border: 'none',
                background: activeTab === item.id ? '#fca5a5' : 'transparent',
                color: activeTab === item.id ? 'white' : '#4a5568',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                transition: 'all 0.3s ease',
                borderRadius: activeTab === item.id ? '0 8px 8px 0' : '0',
                margin: activeTab === item.id ? '0 1rem 0 0' : '0'
              }}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '2rem', overflow: 'auto' }}>
          {activeTab === 'dashboard' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'white', margin: 0 }}>Dashboard Overview</h2>
              </div>

              {/* Stats Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {[
                  { title: 'Total Students', value: stats.totalStudents, icon: Users, color: '#4ade80' },
                  { title: 'Active Events', value: stats.totalEvents, icon: Calendar, color: '#60a5fa' },
                ].map((stat, index) => (
                  <div key={index} style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    padding: '2rem',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                  onMouseEnter={e => {
                    e.target.style.transform = 'translateY(-5px)';
                    e.target.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={e => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ fontSize: '0.875rem', color: '#718096', margin: '0 0 0.5rem 0', fontWeight: '500' }}>{stat.title}</p>
                        <p style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2d3748', margin: 0 }}>{stat.value}</p>
                      </div>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '15px',
                        background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}40)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <stat.icon size={30} style={{ color: stat.color }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2d3748', marginBottom: '1.5rem' }}>Generate Reports</h3>
                <button onClick={()=>generatePDF()}>Generate user report</button>
                <button onClick={()=>generateEvents()}>Generate events report</button>
              </div>
            </div>
          )}

          {activeTab === 'students' && <Students/>}

          {activeTab === 'events' && <Events/>}
        </main>
      </div>
    </div>
  );
};

export default CollegeAdminDashboard;