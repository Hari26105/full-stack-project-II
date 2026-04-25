import React from 'react';

const EventList = ({ events, onSelectEvent }) => {
  if (events.length === 0) {
    return (
      <div className="empty-state-container">
        <h2>No Events Available</h2>
        <p>There are currently no events registered. Please check back later or contact the administrator.</p>
      </div>
    );
  }

  return (
    <div className="event-list-container">
      <h2 className="section-title">Upcoming Campus Events</h2>
      <div className="event-cards-grid">
        {events.map(evt => (
          <div key={evt.id} className="event-card">
            <div className="event-card-header">
              <h3>{evt.name}</h3>
              <span className="dept-badge">{evt.department}</span>
            </div>
            <div className="event-card-body">
              <p><strong>Date:</strong> {evt.datetime}</p>
              <p><strong>Venue:</strong> {evt.venue}</p>
              <p><strong>Price:</strong> ${evt.price.toFixed(2)}</p>
            </div>
            <div className="event-card-footer">
              <div className="ticket-status-small">
                <span className={`status-dot ${evt.availableTickets === 0 ? 'sold-out' : ''}`}></span>
                {evt.availableTickets === 0 
                  ? 'Sold Out' 
                  : `${evt.availableTickets} Tickets Available`}
              </div>
              <button 
                className="btn-primary" 
                onClick={() => onSelectEvent(evt)}
                disabled={evt.availableTickets === 0}
              >
                {evt.availableTickets === 0 ? 'Sold Out' : 'Book Now'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventList;
