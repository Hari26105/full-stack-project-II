import React, { useState } from 'react';

const AdminDashboard = ({ events, onAddEvent }) => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    datetime: '',
    venue: '',
    price: '',
    totalTickets: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Event name is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.datetime.trim()) newErrors.datetime = 'Date & Time is required';
    if (!formData.venue.trim()) newErrors.venue = 'Venue is required';
    
    const priceNum = parseFloat(formData.price);
    if (formData.price === '' || isNaN(priceNum) || priceNum < 0) {
      newErrors.price = 'Please enter a valid price (0 or greater)';
    }

    const ticketsNum = parseInt(formData.totalTickets, 10);
    if (!formData.totalTickets || isNaN(ticketsNum) || ticketsNum <= 0) {
      newErrors.totalTickets = 'Please enter a valid positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const newEvent = {
        id: Date.now().toString(),
        name: formData.name,
        department: formData.department,
        datetime: formData.datetime,
        venue: formData.venue,
        price: parseFloat(formData.price),
        totalTickets: parseInt(formData.totalTickets, 10),
        availableTickets: parseInt(formData.totalTickets, 10)
      };
      onAddEvent(newEvent);
      
      // Reset form
      setFormData({
        name: '',
        department: '',
        datetime: '',
        venue: '',
        price: '',
        totalTickets: ''
      });
      setErrors({});
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-grid">
        <div className="booking-form-card">
          <h3>Create New Event</h3>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Event Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error-input' : ''}
                placeholder="E.g. Spring Tech Symposium"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input
                type="text"
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className={errors.department ? 'error-input' : ''}
                placeholder="E.g. Computer Science"
              />
              {errors.department && <span className="error-text">{errors.department}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="datetime">Date & Time</label>
              <input
                type="text"
                id="datetime"
                name="datetime"
                value={formData.datetime}
                onChange={handleChange}
                className={errors.datetime ? 'error-input' : ''}
                placeholder="E.g. October 15, 2024 | 10:00 AM"
              />
              {errors.datetime && <span className="error-text">{errors.datetime}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="venue">Venue</label>
              <input
                type="text"
                id="venue"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                className={errors.venue ? 'error-input' : ''}
                placeholder="E.g. Main Auditorium"
              />
              {errors.venue && <span className="error-text">{errors.venue}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="price">Ticket Price ($)</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={errors.price ? 'error-input' : ''}
                min="0"
                step="0.01"
                placeholder="15.00"
              />
              {errors.price && <span className="error-text">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="totalTickets">Total Tickets Available</label>
              <input
                type="number"
                id="totalTickets"
                name="totalTickets"
                value={formData.totalTickets}
                onChange={handleChange}
                className={errors.totalTickets ? 'error-input' : ''}
                min="1"
                placeholder="100"
              />
              {errors.totalTickets && <span className="error-text">{errors.totalTickets}</span>}
            </div>

            <button type="submit" className="btn-primary btn-block">
              Create Event
            </button>
          </form>
        </div>

        <div className="admin-events-list">
          <h3>Active Events</h3>
          {events.length === 0 ? (
            <div className="empty-state">No events created yet.</div>
          ) : (
            <div className="events-column">
              {events.map(evt => (
                <div key={evt.id} className="event-list-item">
                  <div className="event-list-info">
                    <h4>{evt.name}</h4>
                    <p>{evt.department} | {evt.datetime}</p>
                  </div>
                  <div className="event-list-stats">
                    <span className={`stat-badge ${evt.availableTickets === 0 ? 'sold-out' : ''}`}>
                      {evt.availableTickets} / {evt.totalTickets} left
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
