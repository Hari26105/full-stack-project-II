import React from 'react';

const EventDetails = ({ availableTickets, eventInfo }) => {
  return (
    <div className="event-details-card">
      <h2>{eventInfo.name}</h2>
      <div className="event-meta">
        <p><strong>Department:</strong> {eventInfo.department}</p>
        <p><strong>Date & Time:</strong> {eventInfo.datetime}</p>
        <p><strong>Venue:</strong> {eventInfo.venue}</p>
        <p><strong>Ticket Price:</strong> ${eventInfo.price.toFixed(2)}</p>
      </div>
      <div className="ticket-status">
        <div className={`ticket-count ${availableTickets === 0 ? 'sold-out' : ''}`}>
          {availableTickets}
        </div>
        <span>Tickets Available</span>
      </div>
    </div>
  );
};

export default EventDetails;
