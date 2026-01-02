'use client'
import { faEdit, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, {useState,useEffect} from 'react'

const Events = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showStudentForm, setShowStudentForm] = useState(false);
    const [showEventForm, setShowEventForm] = useState(false);
    const [showCourseForm, setShowCourseForm] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [editingEvent, setEditingEvent] = useState(null);
    const [loading,setLoading] = useState(false)
    const resetEventForm = () => {
        setEventForm({ title: '', date: '', time: '', location: '', description: '', attendees: 0 });
        setEditingEvent(null);
      };
    
      const [events, setEvents] = useState([
        { id: 1, title: 'Spring Career Fair', date: '2025-03-15', time: '10:00 AM', location: 'Main Hall', description: 'Annual career fair with 50+ companies', attendees: 245 },
        { id: 2, title: 'Alumni Networking Night', date: '2025-03-22', time: '6:00 PM', location: 'Student Center', description: 'Network with successful alumni', attendees: 89 },
        { id: 3, title: 'Research Symposium', date: '2025-04-05', time: '9:00 AM', location: 'Science Building', description: 'Student research presentations', attendees: 156 }
      ]);
      
  const [eventForm, setEventForm] = useState({
    title: '', date: '', time: '', location: '', description: ''
  });

  useEffect(()=>{
    const fetchData = async()=>{
        setLoading(true)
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
            setLoading(false)
        }
    
    }
    fetchData()
},[])

const formatdate = (date)=>{
    const utcDate = new Date(date);
    const sastTime = utcDate.toLocaleString('en-ZA', {
      timeZone: 'Africa/Johannesburg'
    });

    return sastTime
}

  const handleAddEvent = async()=>{
    try {
        const response = await fetch('http://localhost:3000/admin/addevent',{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
              },
            body: JSON.stringify(eventForm)
        })
        if(response.ok){
            alert('data added')
            const data = await response.json()
            // setStudents(prev=>prev,...data)
        }
    } catch (error) {
        console.error(error)
    }
  }
    
      const handleEditEvent = (event) => {
        setEventForm({ ...event });
        setEditingEvent(event);
        setShowEventForm(true);
      };
    
      const handleDeleteEvent = (id) => {
        setEvents(events.filter(e => e.id !== id));
      };
      if(loading){
        return <div>..loading</div>
      }
  return (
    <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'white', margin: 0 }}>Event Management</h2>
      <button
        onClick={() => setShowEventForm(true)}
        style={{
          background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '12px',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 4px 20px rgba(96, 165, 250, 0.3)',
          transition: 'transform 0.2s ease'
        }}
        onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
      >
        <FontAwesomeIcon icon={faPlus} size={20} />
        Add Event
      </button>
    </div>

    {/* Events Grid */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
      {events.map(event => (
        <div key={event.id} style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '1.5rem',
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#2d3748', margin: 0 }}>{event.title}</h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => handleEditEvent(event)}
                style={{
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                <FontAwesomeIcon icon={faEdit} size={16} />
              </button>
              <button
                onClick={() => handleDeleteEvent(event.id)}
                style={{
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                <FontAwesomeIcon icon={faTrash} size={16} />
              </button>
            </div>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.875rem', color: '#718096', margin: '0.25rem 0' }}>
              <strong>Date:</strong> {formatdate(event.event_date)}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#718096', margin: '0.25rem 0' }}>
              <strong>Time:</strong> {event.time}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#718096', margin: '0.25rem 0' }}>
              <strong>Location:</strong> {event.location}
            </p>
          </div>
          <p style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '1rem' }}>{event.description}</p>
        </div>
      ))}
    </div>

    {/* Event Form Modal */}
    {showEventForm && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '2rem',
          width: '500px',
          maxWidth: '90vw',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2d3748', marginBottom: '1.5rem' }}>
            {editingEvent ? 'Edit Event' : 'Add New Event'}
          </h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Event Title"
              value={eventForm.title}
              onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="date"
              value={eventForm.date}
              onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="time"
              value={eventForm.time}
              onChange={(e) => setEventForm({...eventForm, time: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="text"
              placeholder="Location"
              value={eventForm.location}
              onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <textarea
              placeholder="Event Description"
              value={eventForm.description}
              onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
              rows={3}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none',
                resize: 'vertical'
              }}
            />
   
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              onClick={handleAddEvent}
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {editingEvent ? 'Update' : 'Add'} Event
            </button>
            <button
              onClick={() => {
                setShowEventForm(false);
                resetEventForm();
              }}
              style={{
                flex: 1,
                background: '#6b7280',
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
  )
}

export default Events