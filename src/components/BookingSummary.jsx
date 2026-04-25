import React from 'react';

const BookingSummary = ({ summary, eventName, onBookAnother }) => {
  return (
    <div className="booking-summary-card">
      <div className="success-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      </div>
      <h2>Booking Confirmed!</h2>
      <p className="confirmation-msg">Thank you, <strong>{summary.name}</strong>. Your tickets have been successfully booked.</p>
      
      <div className="summary-details">
        <div className="summary-item">
          <span className="summary-label">Event</span>
          <span className="summary-value">{eventName}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Tickets Booked</span>
          <span className="summary-value">{summary.tickets}</span>
        </div>
        <div className="summary-item total-amount">
          <span className="summary-label">Total Amount</span>
          <span className="summary-value">${summary.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <button className="btn-primary btn-block mt-4" onClick={onBookAnother}>
        Book Another Ticket
      </button>
    </div>
  );
};

export default BookingSummary;
