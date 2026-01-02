'use client'
import React,{useEffect, useState} from 'react'
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './calendar.css'; 

const Calender = () => {
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState([])
  const [isClient, setIsClient] = useState(false);


  useEffect(() => {
    setIsClient(true);
    setDate(new Date())
    const fetchEvents = async () => {
        try {
            const response = await fetch('http://localhost:3000/events');
            if (response.ok) {
                const data = await response.json();
                setEvents(data);
                console.log(data);
                
            } else {
                console.error('Failed to fetch events');
            }  
        } catch (error) {
            console.error('Error fetching events:', error);
        }

    }
    fetchEvents();
  },[])

  if (!isClient) return null;

  const eventsForSelectedDate = events.filter(event => {
    const eventDate = new Date(event.event_date);
    return eventDate.toISOString().split('T')[0] === date.toISOString().split('T')[0];
  });
  return (
    <div className='calendar-container'>
        <h1 className='calendar-title'>View upcoming events and deadlines</h1>
        <p className='calendar-description'>Select a date to see events scheduled for that day.</p>
        <div className="calendar-events">
        <Calendar
        onChange={setDate}
        value={date}
      />
      <div className="infomation">
        <h2 className='calendar-date'>{date.toDateString()}</h2>
        {eventsForSelectedDate.length > 0 ? 
        <div>
        <p>{eventsForSelectedDate[0].title}</p>
        <p>{eventsForSelectedDate[0].description}</p>
        <p>{eventsForSelectedDate[0].location}</p>
        <p>{eventsForSelectedDate[0].time}</p>
        </div> :
        <p className='calendar-event'>No events scheduled for this date.</p>
        }
      </div>
        </div>
    
    </div>
  );
}

export default Calender