import React, { useState, useEffect } from 'react';
import EventDetails from './components/EventDetails';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';
import AdminDashboard from './components/AdminDashboard';
import EventList from './components/EventList';
import './index.css';

function App() {
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem('campusEvents');
    return savedEvents ? JSON.parse(savedEvents) : [];
  });
  const [view, setView] = useState('user'); // 'user', 'admin', 'booking'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingSummary, setBookingSummary] = useState(null);

  // Save to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem('campusEvents', JSON.stringify(events));
  }, [events]);

  const handleAddEvent = (newEvent) => {
    setEvents(prev => [...prev, newEvent]);
  };

  const handleSelectEvent = (evt) => {
    setSelectedEvent(evt);
    setView('booking');
    setBookingSummary(null);
  };

  const handleBook = (bookingData) => {
    const totalAmount = bookingData.tickets * selectedEvent.price;
    
    // Update the available tickets for the selected event
    const updatedEvents = events.map(evt => {
      if (evt.id === selectedEvent.id) {
        const newAvailable = evt.availableTickets - bookingData.tickets;
        const updatedEvent = { ...evt, availableTickets: newAvailable };
        setSelectedEvent(updatedEvent); // Update local selected event too
        return updatedEvent;
      }
      return evt;
    });
    
    setEvents(updatedEvents);
    setBookingSummary({
      ...bookingData,
      totalAmount
    });
  };

  const handleBookAnother = () => {
    setBookingSummary(null);
    setView('user');
    setSelectedEvent(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Campus Event Registration</h1>
          <nav className="main-nav">
            <button 
              className={`nav-btn ${view !== 'admin' ? 'active' : ''}`}
              onClick={() => { setView('user'); setSelectedEvent(null); setBookingSummary(null); }}
            >
              Event Portal
            </button>
            <button 
              className={`nav-btn ${view === 'admin' ? 'active' : ''}`}
              onClick={() => { setView('admin'); setSelectedEvent(null); setBookingSummary(null); }}
            >
              Admin Dashboard
            </button>
          </nav>
        </div>
      </header>
      
      <main className="main-content">
        {view === 'admin' && (
          <AdminDashboard events={events} onAddEvent={handleAddEvent} />
        )}

        {view === 'user' && (
          <EventList events={events} onSelectEvent={handleSelectEvent} />
        )}

        {view === 'booking' && selectedEvent && (
          <div className="layout-grid">
            <div className="left-column">
              <EventDetails 
                availableTickets={selectedEvent.availableTickets} 
                eventInfo={selectedEvent} 
              />
              <button 
                className="btn-secondary btn-block mt-4"
                onClick={() => { setView('user'); setSelectedEvent(null); setBookingSummary(null); }}
              >
                ← Back to Events
              </button>
            </div>
            
            <div className="right-column">
              {bookingSummary ? (
                <BookingSummary 
                  summary={bookingSummary}
                  eventName={selectedEvent.name}
                  onBookAnother={handleBookAnother}
                />
              ) : (
                <BookingForm 
                  availableTickets={selectedEvent.availableTickets}
                  onBook={handleBook}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
