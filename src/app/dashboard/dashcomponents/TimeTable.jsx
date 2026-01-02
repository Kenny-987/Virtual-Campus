import React, { useState, useEffect } from 'react';
import { Clock, Calendar, BookOpen, Eye, Grid } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';

const TimetableViewer = ({setShowTimeTable}) => {
  const [timetable, setTimetable] = useState({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: []
  });
  
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
  const [selectedDay, setSelectedDay] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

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

  const getCurrentDay = () => {
    const today = new Date();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return dayNames[today.getDay()];
  };

  const isCurrentClass = (startTime, endTime) => {
    const now = currentTime;
    const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    return currentTimeStr >= startTime && currentTimeStr <= endTime && getCurrentDay() !== 'Sunday' && getCurrentDay() !== 'Saturday';
  };

  const isUpcoming = (startTime) => {
    const now = currentTime;
    const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    return currentTimeStr < startTime && getCurrentDay() !== 'Sunday' && getCurrentDay() !== 'Saturday';
  };

  const getTodayClasses = () => {
    const today = getCurrentDay();
    if (days.includes(today)) {
      return timetable[today] || [];
    }
    return [];
  };

  const getNextClass = () => {
    const todayClasses = getTodayClasses();
    const now = currentTime;
    const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    return todayClasses.find(cls => cls.startTime > currentTimeStr);
  };

  const filteredDays = selectedDay ? [selectedDay] : days;

  // Cards View Component
  const CardsView = () => (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '25px'
    }}>
      {filteredDays.map(day => (
        <div key={day} style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '25px',
          boxShadow: getCurrentDay() === day ? '0 8px 25px rgba(52, 152, 219, 0.3)' : '0 4px 15px rgba(0,0,0,0.1)',
          border: getCurrentDay() === day ? '3px solid #3498db' : '1px solid #e9ecef',
          transform: getCurrentDay() === day ? 'scale(1.02)' : 'scale(1)',
          transition: 'all 0.3s ease'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px'
          }}>
            <h3 style={{
              color: '#2c3e50',
              fontSize: '1.5rem',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <Calendar size={24} color={getCurrentDay() === day ? '#3498db' : '#2c3e50'} />
              {day}
            </h3>
            {getCurrentDay() === day && (
              <span style={{
                backgroundColor: '#e8f5e8',
                color: '#27ae60',
                padding: '5px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                TODAY
              </span>
            )}
          </div>
          
          {timetable[day].length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#7f8c8d'
            }}>
              <BookOpen size={48} color="#bdc3c7" />
              <p style={{ margin: '15px 0 0 0', fontSize: '16px' }}>No classes scheduled</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {timetable[day].map((entry, index) => {
                const isCurrent = getCurrentDay() === day && isCurrentClass(entry.startTime, entry.endTime);
                const isNext = getCurrentDay() === day && isUpcoming(entry.startTime);
                
                return (
                  <div key={index} style={{
                    backgroundColor: isCurrent ? '#e8f5e8' : isNext ? '#fff3cd' : '#f8f9fa',
                    padding: '18px',
                    borderRadius: '12px',
                    border: isCurrent ? '2px solid #27ae60' : isNext ? '2px solid #ffc107' : '1px solid #dee2e6',
                    position: 'relative',
                    transition: 'all 0.3s ease'
                  }}>
                    {isCurrent && (
                      <div style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '15px',
                        backgroundColor: '#27ae60',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 'bold'
                      }}>
                        NOW
                      </div>
                    )}
                    {isNext && !isCurrent && (
                      <div style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '15px',
                        backgroundColor: '#ffc107',
                        color: '#856404',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 'bold'
                      }}>
                        NEXT
                      </div>
                    )}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <div style={{
                          fontWeight: 'bold',
                          color: isCurrent ? '#155724' : '#2c3e50',
                          fontSize: '18px',
                          marginBottom: '8px'
                        }}>
                          {entry.subject}
                        </div>
                        <div style={{
                          color: isCurrent ? '#155724' : '#6c757d',
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}>
                          <Clock size={16} />
                          {formatTimeRange(entry.startTime, entry.endTime)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  // Table View Component
  const TableView = () => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '16px',
      padding: '25px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      overflowX: 'auto'
    }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '14px'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa' }}>
            <th style={{
              padding: '15px',
              textAlign: 'left',
              borderBottom: '2px solid #dee2e6',
              color: '#2c3e50',
              fontWeight: 'bold'
            }}>Time</th>
            {days.map(day => (
              <th key={day} style={{
                padding: '15px',
                textAlign: 'center',
                borderBottom: '2px solid #dee2e6',
                color: getCurrentDay() === day ? '#3498db' : '#2c3e50',
                fontWeight: 'bold',
                backgroundColor: getCurrentDay() === day ? '#e3f2fd' : 'transparent'
              }}>
                {day}
                {getCurrentDay() === day && (
                  <div style={{
                    fontSize: '10px',
                    color: '#3498db',
                    marginTop: '2px'
                  }}>TODAY</div>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(() => {
            // Get all unique time slots
            const allTimes = new Set();
            days.forEach(day => {
              timetable[day].forEach(entry => {
                allTimes.add(entry.startTime);
              });
            });
            
            const sortedTimes = Array.from(allTimes).sort();
            
            return sortedTimes.map(time => (
              <tr key={time} style={{ borderBottom: '1px solid #e9ecef' }}>
                <td style={{
                  padding: '15px',
                  fontWeight: 'bold',
                  color: '#495057',
                  borderRight: '1px solid #e9ecef'
                }}>
                  {formatTimeRange(time, time).split(' - ')[0]}
                </td>
                {days.map(day => {
                  const classAtTime = timetable[day].find(entry => entry.startTime === time);
                  const isCurrent = getCurrentDay() === day && classAtTime && isCurrentClass(classAtTime.startTime, classAtTime.endTime);
                  
                  return (
                    <td key={day} style={{
                      padding: '15px',
                      textAlign: 'center',
                      backgroundColor: isCurrent ? '#e8f5e8' : 'transparent',
                      border: isCurrent ? '2px solid #27ae60' : 'none'
                    }}>
                      {classAtTime ? (
                        <div>
                          <div style={{
                            fontWeight: 'bold',
                            color: isCurrent ? '#155724' : '#2c3e50'
                          }}>
                            {classAtTime.subject}
                          </div>
                          <div style={{
                            fontSize: '12px',
                            color: isCurrent ? '#155724' : '#6c757d',
                            marginTop: '4px'
                          }}>
                            {formatTimeRange(classAtTime.startTime, classAtTime.endTime)}
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: '#dee2e6' }}>-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ));
          })()}
        </tbody>
      </table>
    </div>
  );

  const nextClass = getNextClass();
  const todayClasses = getTodayClasses();

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        <h1 style={{
          color: '#2c3e50',
          fontSize: '2.8rem',
          margin: '0 0 10px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '15px'
        }}>
          <Eye size={40} color="#3498db" />
          My Timetable
          <span onClick={()=>{setShowTimeTable(false)}}><FontAwesomeIcon color='red' icon={faClose}/></span>
        </h1>
        <p style={{
          color: '#7f8c8d',
          fontSize: '18px',
          margin: 0
        }}>
          {currentTime.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })} • {currentTime.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>

      {/* Today's Summary */}
      {days.includes(getCurrentDay()) && (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '25px',
          marginBottom: '30px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          border: '1px solid #e9ecef'
        }}>
          <h2 style={{
            color: '#2c3e50',
            fontSize: '1.5rem',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <Calendar size={24} color="#3498db" />
            Today's Schedule
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            <div style={{
              backgroundColor: '#e8f5e8',
              padding: '20px',
              borderRadius: '12px',
              border: '2px solid #27ae60'
            }}>
              <h3 style={{ color: '#155724', margin: '0 0 10px 0' }}>Classes Today</h3>
              <p style={{ color: '#155724', fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                {todayClasses.length}
              </p>
            </div>
            
            {nextClass && (
              <div style={{
                backgroundColor: '#fff3cd',
                padding: '20px',
                borderRadius: '12px',
                border: '2px solid #ffc107'
              }}>
                <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>Next Class</h3>
                <p style={{ color: '#856404', fontSize: '18px', fontWeight: 'bold', margin: '0 0 5px 0' }}>
                  {nextClass.subject}
                </p>
                <p style={{ color: '#856404', fontSize: '14px', margin: 0 }}>
                  {formatTimeRange(nextClass.startTime, nextClass.endTime)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* View Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '15px',
        marginBottom: '30px',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            style={{
              padding: '10px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontSize: '14px',
              backgroundColor: 'white'
            }}
          >
            <option value="">All Days</option>
            {days.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setViewMode('cards')}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: viewMode === 'cards' ? '#3498db' : 'white',
              color: viewMode === 'cards' ? 'white' : '#2c3e50',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <Calendar size={16} />
            Cards
          </button>
          <button
            onClick={() => setViewMode('table')}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: viewMode === 'table' ? '#3498db' : 'white',
              color: viewMode === 'table' ? 'white' : '#2c3e50',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <Grid size={16} />
            Table
          </button>
        </div>
      </div>

      {/* Main Content */}
      {viewMode === 'cards' ? <CardsView /> : <TableView />}
    </div>
  );
};

export default TimetableViewer;