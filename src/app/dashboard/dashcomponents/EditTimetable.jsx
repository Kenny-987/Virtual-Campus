import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save, Edit3 } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';
import { resolve } from 'path';

const TimetableEditor = ({setShowEditor}) => {
  const [timetable, setTimetable] = useState({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: []
  });
  
  const [currentEntry, setCurrentEntry] = useState({
    day: 'Monday',
    subject: '',
    startTime: '',
    endTime: ''
  });
  
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editingDay, setEditingDay] = useState('');
  const [saveStatus, setSaveStatus] = useState('');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Load timetable from state (simulating database)
  useEffect(() => {
    // In a real app, you would load from your database here
    const savedTimetable = localStorage.getItem('studentTimetable');
    if (savedTimetable) {
      setTimetable(JSON.parse(savedTimetable));
    }
  }, []);

  const addOrUpdateEntry = () => {
    if (!currentEntry.subject || !currentEntry.startTime || !currentEntry.endTime) {
      alert('Please fill in all fields');
      return;
    }

    const newTimetable = { ...timetable };
    const entry = {
      subject: currentEntry.subject,
      startTime: currentEntry.startTime,
      endTime: currentEntry.endTime
    };

    if (editingIndex >= 0) {
      // Update existing entry
      newTimetable[editingDay][editingIndex] = entry;
      setEditingIndex(-1);
      setEditingDay('');
    } else {
      // Add new entry
      newTimetable[currentEntry.day].push(entry);
    }

    // Sort entries by start time
    newTimetable[currentEntry.day].sort((a, b) => 
      a.startTime.localeCompare(b.startTime)
    );

    setTimetable(newTimetable);
    setCurrentEntry({
      day: currentEntry.day,
      subject: '',
      startTime: '',
      endTime: ''
    });
  };

  const editEntry = (day, index) => {
    const entry = timetable[day][index];
    setCurrentEntry({
      day,
      subject: entry.subject,
      startTime: entry.startTime,
      endTime: entry.endTime
    });
    setEditingIndex(index);
    setEditingDay(day);
  };

  const deleteEntry = (day, index) => {
    const newTimetable = { ...timetable };
    newTimetable[day].splice(index, 1);
    setTimetable(newTimetable);
  };

  const saveToDatabase =async () => {
    // Simulate saving to database
    localStorage.setItem('studentTimetable', JSON.stringify(timetable));
    setSaveStatus('Timetable saved successfully!');
    setTimeout(() => setSaveStatus(''), 3000);
    
    try {
        const response = await fetch('/api/timetable', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(timetable)
            });
    
            if (response.ok){
                setShowEditor(false)
            }
    } catch (error) {
        console.error(error)
    }
    // In a real app, you would make an API call here:
    // fetch('/api/timetable', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(timetable)
    // });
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

  return (
    <div style={{
        position:'absolute',
        left:'0',
        top:'0',
        width:'100%',
      zIndex:'100',
      background:"#222"
    }}>
            <div style={{
        
    //   height:'100%',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      background:'#fff',

    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#2c3e50',
        marginBottom: '30px',
        fontSize: '2.5rem'
      }}>
       Timetable Editor
       <span onClick={()=>{setShowEditor(false)}}><FontAwesomeIcon icon={faClose} color='red'/></span>
      </h1>

      {/* Add/Edit Entry Form */}
      <div style={{
        backgroundColor: 'white',
        padding: '25px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h2 style={{
          color: '#34495e',
          marginBottom: '20px',
          fontSize: '1.5rem'
        }}>
          {editingIndex >= 0 ? 'Edit Entry' : 'Add New Entry'}
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginBottom: '20px'
        }}>
          <div>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: 'bold',
              color: '#555'
            }}>Day:</label>
            <select
              value={currentEntry.day}
              onChange={(e) => setCurrentEntry({...currentEntry, day: e.target.value})}
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            >
              {days.map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: 'bold',
              color: '#555'
            }}>Subject:</label>
            <input
              type="text"
              value={currentEntry.subject}
              onChange={(e) => setCurrentEntry({...currentEntry, subject: e.target.value})}
              placeholder="e.g., Mathematics"
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            />
          </div>
          
          <div>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: 'bold',
              color: '#555'
            }}>Start Time:</label>
            <input
              type="time"
              value={currentEntry.startTime}
              onChange={(e) => setCurrentEntry({...currentEntry, startTime: e.target.value})}
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            />
          </div>
          
          <div>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: 'bold',
              color: '#555'
            }}>End Time:</label>
            <input
              type="time"
              value={currentEntry.endTime}
              onChange={(e) => setCurrentEntry({...currentEntry, endTime: e.target.value})}
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            />
          </div>
        </div>
        
        <button
          onClick={addOrUpdateEntry}
          style={{
            backgroundColor: editingIndex >= 0 ? '#f39c12' : '#3498db',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginRight: '10px'
          }}
        >
          <Plus size={20} />
          {editingIndex >= 0 ? 'Update Entry' : 'Add Entry'}
        </button>
      </div>

      {/* Save Button and Status */}
      <div style={{
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        <button
          onClick={saveToDatabase}
          style={{
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          <Save size={24} />
          Save Timetable
        </button>
        
        {saveStatus && (
          <div style={{
            marginTop: '15px',
            padding: '10px',
            backgroundColor: '#d4edda',
            color: '#155724',
            borderRadius: '6px',
            display: 'inline-block'
          }}>
            {saveStatus}
          </div>
        )}
      </div>

      {/* Timetable Display */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {days.map(day => (
          <div key={day} style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            border: '1px solid #e9ecef'
          }}>
            <h3 style={{
              color: '#2c3e50',
              marginBottom: '15px',
              fontSize: '1.3rem',
              borderBottom: '2px solid #3498db',
              paddingBottom: '10px'
            }}>
              {day}
            </h3>
            
            {timetable[day].length === 0 ? (
              <p style={{
                color: '#7f8c8d',
                fontStyle: 'italic',
                textAlign: 'center',
                padding: '20px 0'
              }}>
                No classes scheduled
              </p>
            ) : (
              <div>
                {timetable[day].map((entry, index) => (
                  <div key={index} style={{
                    backgroundColor: '#f8f9fa',
                    padding: '15px',
                    marginBottom: '10px',
                    borderRadius: '8px',
                    border: '1px solid #dee2e6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <div style={{
                        fontWeight: 'bold',
                        color: '#2c3e50',
                        marginBottom: '5px',
                        fontSize: '16px'
                      }}>
                        {entry.subject}
                      </div>
                      <div style={{
                        color: '#6c757d',
                        fontSize: '14px'
                      }}>
                        {formatTimeRange(entry.startTime, entry.endTime)}
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => editEntry(day, index)}
                        style={{
                          backgroundColor: '#f39c12',
                          color: 'white',
                          border: 'none',
                          padding: '6px 8px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => deleteEntry(day, index)}
                        style={{
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          border: 'none',
                          padding: '6px 8px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
    </div>

  );
};

export default TimetableEditor;