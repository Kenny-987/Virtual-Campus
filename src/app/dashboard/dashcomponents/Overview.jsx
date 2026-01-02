'use client'
import React, { useState,useEffect } from 'react'
import { Bell, Calendar, BookOpen, Users, MessageCircle, Settings, User, Home, GraduationCap, Clock, ChevronRight } from 'lucide-react';
import TimetableEditor from './EditTimetable'
import TimeTableViewer from './TimeTable'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faEye } from '@fortawesome/free-solid-svg-icons';

const Overview = ({user}) => {
  const [tasks,setTasks] = useState([])
  const [tasksLeft,setTasksLeft] = useState(null)
  const [showEditor,setShowEditor] = useState(false)
  const [showTimeTable,setShowTimeTable] = useState(false)

    const quickStats = [
        { title: 'Completed Assignments', value: `${tasksLeft?.length}/${tasks.length}`, icon: BookOpen, color: '#0ea5e9' },
    ];
    

    const [timetable, setTimetable] = useState({
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: []
    });
    const [currentTime, setCurrentTime] = useState(new Date());
  
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
    // Load timetable from storage
    useEffect(() => {
      const savedTimetable = localStorage.getItem('studentTimetable');
      if (savedTimetable) {
        setTimetable(JSON.parse(savedTimetable));
      }
    }, []);
  
    // Update current time every minute
    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentTime(new Date());
      }, 60000);
      return () => clearInterval(timer);
    }, []);
  
    const getCurrentDay = () => {
      return days[currentTime.getDay()];
    };
  
    const formatTimeRange = (startTime, endTime) => {
      const formatTime = (time24) => {
        const [hours, minutes] = time24.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        return `${displayHour}:${minutes} ${ampm}`;
      };
      
      return `${formatTime(startTime)} - ${formatTime(endTime)}`;
    };
  
    const isCurrentClass = (startTime, endTime) => {
      const now = currentTime;
      const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      return currentTimeStr >= startTime && currentTimeStr <= endTime;
    };
  
    const getTodayClasses = () => {
      const today = getCurrentDay();
      if (['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(today)) {
        return timetable[today] || [];
      }
      return [];
    };
  
    const todayClasses = getTodayClasses();
    const currentDay = getCurrentDay();
    
    // Transform timetable data to match the expected format
    const upcomingClasses = todayClasses.map((classItem, index) => {
      const isLive = isCurrentClass(classItem.startTime, classItem.endTime);
      return {
        name: classItem.subject,
        instructor: '', // You can add instructor field to your timetable data if needed
        room: '', // You can add room field to your timetable data if needed
        time: formatTimeRange(classItem.startTime, classItem.endTime),
        status: isLive ? 'today' : 'upcoming'
      };
    });
    useEffect(()=>{
      const getTasks = async()=>{
          try {
              const token = localStorage.getItem('token')
              const response = await fetch('http://localhost:3000/user/gettasks',{
                  method:'GET',
                  headers: {
                      'Authorization': `Bearer ${token}`, 
                      'Content-Type': 'application/json',
                  },
              })
              if(response.ok){
                  const data = await response.json()
                  console.log('Tasks:', data);
                  setTasks(data)
                  setTasksLeft(data.filter((d)=>d.status == 'complete'))
              }else{
                  console.log('something happened');
              }
          } catch (error) {
              console.error(error)
          }
      }
      getTasks()
      },[])


    return (
    <>

      {showEditor && <TimetableEditor setShowEditor={setShowEditor}/>}
      {showTimeTable && <TimeTableViewer setShowTimeTable={setShowTimeTable}/>}

    <div className="welcome-section">
            <h2 className="welcome-title">Welcome {user?.fullname}</h2>
            <p className="welcome-subtitle">
            {/* You have 3 classes today and 12 pending assignments to review. */}
            </p>
        </div>
        
          {/* Quick Stats */}
        <div className="stats-grid">
            {quickStats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                  <stat.icon size={24} color="white" />
                </div>
                <div className="stat-content">
                  <p className="stat-title">{stat.title}</p>
                  <h3 className="stat-value">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>


            <div className="schedule-card" style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      border: '1px solid #e5e7eb'
    }}>
      <div className="card-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <h3 className="card-title" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#1f2937',
          margin: 0
        }}>
          <Calendar size={20} color="#4f46e5" />
          {currentDay === 'Saturday' || currentDay === 'Sunday' ? 
            'Weekend - No Classes' : 
            `${currentDay}'s Time Table`
          }
          <span className="class-count" style={{
            backgroundColor: '#4f46e5',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '0.75rem',
            fontWeight: 'normal'
          }}>
            {todayClasses.length} classes
          </span>
        </h3>
        <div className="editTable" style={{
          display: 'flex',
          gap: '8px'
        }}>
          <button 
            onClick={() => {setShowTimeTable(true)}}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 12px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            <FontAwesomeIcon icon={faEye} size={16} />
            View Full timetable
          </button>
          <button 
            onClick={() => {setShowEditor(true)}}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 12px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            <FontAwesomeIcon icon={faEdit} size={16} />
            Edit Timetable
          </button>
        </div>
      </div>

      <div className="classes-list" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {todayClasses.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: '#6b7280'
          }}>
            <Clock size={48} color="#d1d5db" style={{ margin: '0 auto 15px' }} />
            <p style={{ 
              margin: 0, 
              fontSize: '16px',
              fontWeight: '500'
            }}>
              {currentDay === 'Saturday' || currentDay === 'Sunday' ? 
                'Enjoy your weekend!' : 
                'No classes scheduled for today'
              }
            </p>
          </div>
        ) : (
          upcomingClasses.map((class_, index) => (
            <div 
              key={index} 
              className={`class-item ${class_.status === 'today' ? 'current' : ''}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                backgroundColor: class_.status === 'today' ? '#ecfdf5' : '#f9fafb',
                border: class_.status === 'today' ? '2px solid #10b981' : '1px solid #e5e7eb',
                borderRadius: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <div className="class-info" style={{ flex: 1 }}>
                <h4 className="class-name" style={{
                  margin: '0 0 4px 0',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: class_.status === 'today' ? '#047857' : '#1f2937'
                }}>
                  {class_.name}
                </h4>
                {class_.instructor && (
                  <p className="class-instructor" style={{
                    margin: '0 0 2px 0',
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    {class_.instructor}
                  </p>
                )}
                {class_.room && (
                  <p className="class-room" style={{
                    margin: 0,
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    Room: {class_.room}
                  </p>
                )}
              </div>
              <div className="class-time-section" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '4px'
              }}>
                <span className={`class-time ${class_.status === 'today' ? 'live' : ''}`} style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: class_.status === 'today' ? '#047857' : '#374151',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Clock size={14} />
                  {class_.time}
                </span>
                {class_.status === 'today' && (
                  <div className="live-indicator" style={{
                    backgroundColor: '#dc2626',
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    animation: 'pulse 2s infinite'
                  }}>
                    Live now
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
        
        .class-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        button:hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }
      `}</style>
    </div>
          </>
  )
}

export default Overview