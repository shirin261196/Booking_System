import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import { getSlots, deleteSlot } from '../api/client';
import { getMonthName } from '../utils/calendar';
import './ScheduledClasses.css';

export default function ScheduledClasses() {
  const navigate = useNavigate();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }
    getSlots()
      .then(setSlots)
      .catch(() => navigate('/login', { replace: true }))
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleAddNewSlot = () => {
    navigate('/select-slots');
  };

  const handleDelete = async (slot) => {
    setDeletingId(slot._id);
    try {
      await deleteSlot(slot._id);
      setSlots((prev) => prev.filter((s) => s._id !== slot._id));
    } catch (err) {
      alert(err.message || 'Failed to delete');
    } finally {
      setDeletingId(null);
    }
  };

  const byMonth = slots.reduce((acc, s) => {
    const key = `${s.year}-${String(s.month).padStart(2, '0')}`;
    if (!acc[key]) acc[key] = { year: s.year, month: s.month, slots: [] };
    acc[key].slots.push(s);
    return acc;
  }, {});

  const sortedMonths = Object.keys(byMonth).sort();

  if (loading) {
    return (
      <AppLayout>
        <div className="scheduled-classes-loading">Loading...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="scheduled-classes-page">
        <div className="scheduled-classes-header">
          <h1 className="scheduled-classes-title">Scheduled Classes</h1>
          <button type="button" className="add-new-slot-btn" onClick={handleAddNewSlot}>
            Add New Slot
          </button>
        </div>

        <div className="scheduled-classes-content">
          {sortedMonths.length === 0 ? (
            <p className="scheduled-classes-empty">
              No scheduled classes yet.{' '}
              <button type="button" className="link-button" onClick={handleAddNewSlot}>
                Add slots
              </button>
            </p>
          ) : (
            sortedMonths.map((key) => {
              const { year, month, slots: monthSlots } = byMonth[key];
              const monthLabel = `${getMonthName(month)} ${year}`;
              return (
                <div key={key} className="scheduled-month-block">
                  <h2 className="scheduled-month-title">{monthLabel}</h2>
                  <div className="scheduled-slots-row">
                    {monthSlots
                      .sort((a, b) => a.date.localeCompare(b.date))
                      .map((slot) => (
                        <div key={slot._id} className="scheduled-slot-wrapper">
                          <button
                            type="button"
                            className="scheduled-slot-delete"
                            onClick={() => handleDelete(slot)}
                            disabled={deletingId === slot._id}
                          >
                            {deletingId === slot._id ? '...' : 'Delete'}
                          </button>
                          <div className="scheduled-slot-card">
                            <span className="scheduled-slot-day-topic">
                              Day {slot.dayNumber} / Topic {slot.topicNumber}
                            </span>
                            <span className="scheduled-slot-date">
                              {slot.date.split('-')[2]}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AppLayout>
  );
}
