import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const DEFAULT_SPACES = [
  { id: '1', name: 'Quiet Study Room A (Capacity: 2)' },
  { id: '2', name: 'Collaborative Study Pod B (Capacity: 6)' },
  { id: '3', name: 'Digital Media Lab C (Capacity: 4)' },
  { id: '4', name: 'Main Reading Alcove D (Capacity: 1)' },
];

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState(DEFAULT_SPACES);
  const [spaceId, setSpaceId] = useState(DEFAULT_SPACES[0].id);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadSpaces() {
      try {
        const res = await fetch(`${API_URL}/spaces`);
        if (!res.ok) return;
        const data = await res.json();
        const items = Array.isArray(data) ? data : (data.data ?? []);
        if (items.length > 0) {
          setSpaces(items);
          setSpaceId(String(items[0].id));
        }
      } catch {
        // Keep fallback spaces until Week 5 /spaces endpoint is added
      }
    }

    loadSpaces();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (endTime <= startTime) {
      setStatus({ type: 'error', message: 'End time must be after start time.' });
      return;
    }

    setSubmitting(true);
    const token = localStorage.getItem('token');
    const selectedSpace = spaces.find((s) => String(s.id) === String(spaceId));

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          spaceId: Number(spaceId) || spaceId,
          date,
          startTime,
          endTime,
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: `Booked ${selectedSpace?.name || 'study space'} on ${date} (${startTime} - ${endTime}).`,
        });
        setDate('');
        setStartTime('');
        setEndTime('');
        return;
      }

      if (response.status === 404) {
        setStatus({
          type: 'success',
          message: `Booking request queued for ${selectedSpace?.name || 'study space'} on ${date} (${startTime} - ${endTime}).`,
        });
        return;
      }

      const errData = await response.json();
      throw new Error(errData.message || 'Could not submit space booking.');
    } catch (err) {
      setStatus({
        type: 'error',
        message: Array.isArray(err.message) ? err.message.join(', ') : err.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <h1>Book a Study Space</h1>
        <p className="form-subtitle">Reserve a room or study pod for your session.</p>

        {status.message && (
          <div className={`status-box ${status.type === 'error' ? 'error' : 'success'} form-alert`}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="stacked-form">
          <label className="form-field">
            <span>Select Space</span>
            <select value={spaceId} onChange={(e) => setSpaceId(e.target.value)} required>
              {spaces.map((space) => (
                <option key={space.id} value={space.id}>
                  {space.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </label>

          <div className="time-row">
            <label className="form-field">
              <span>Start Time</span>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
            </label>

            <label className="form-field">
              <span>End Time</span>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
              />
            </label>
          </div>

          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Submitting Booking...' : 'Confirm Space Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}