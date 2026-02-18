import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import SelectedSlotsModal from '../components/SelectedSlotsModal';
import { getSelectableSlotsForMonth, getCalendarGrid, getMonthName, DAY_NAMES } from '../utils/calendar';
import { getSlots, addSlots } from '../api/client';
import './SelectSlots.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TIME_SLOTS = ['09:00 hs', '06:00 hs'];

export default function SelectSlots() {
  const navigate = useNavigate();
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [savedSlots, setSavedSlots] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }
    getSlots()
      .then((list) => {
        setSavedSlots(list);
        setSelected(list.map((s) => ({ ...s, id: s._id })));
      })
      .catch(() => navigate('/login', { replace: true }))
      .finally(() => setLoading(false));
  }, [navigate]);

  const selectableSlots = getSelectableSlotsForMonth(year, month);
  const selectedThisMonth = selected.filter(
    (s) => Number(s.year) === year && Number(s.month) === month
  );
  const grid = getCalendarGrid(year, month, selectableSlots, selectedThisMonth);

  const toggleSlot = (cell) => {
    if (cell.type === 'empty' || cell.type === 'none' || !cell.slot) return;
    const slot = cell.slot;
    const payload = {
      date: slot.date,
      dayNumber: slot.dayNumber,
      topicNumber: slot.topicNumber,
      month,
      year,
    };
    const exists = selected.find(
      (s) => s.date === payload.date && s.dayNumber === payload.dayNumber
    );
    if (exists) {
      setSelected((prev) => prev.filter((s) => !(s.date === payload.date && s.dayNumber === payload.dayNumber)));
    } else {
      setSelected((prev) => [...prev, { ...payload, id: `temp-${payload.date}-${payload.dayNumber}` }]);
    }
  };

  const handleSubmit = async () => {
    const toAdd = selected.filter((s) => !s._id);
    if (toAdd.length === 0 && savedSlots.length > 0) {
      navigate('/scheduled-classes');
      return;
    }
    if (toAdd.length === 0) return;
    setSubmitting(true);
    try {
      await addSlots(
        toAdd.map(({ date, dayNumber, topicNumber, month: m, year: y }) => ({
          date,
          dayNumber,
          topicNumber,
          month: m,
          year: y,
        }))
      );
      navigate('/scheduled-classes');
    } catch (err) {
      alert(err.message || 'Failed to save slots');
    } finally {
      setSubmitting(false);
    }
  };

  const changeMonth = (m) => {
    if (m < 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else if (m > 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth(m);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="select-slots-loading">Loading...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="select-slots-page">
        <div className="select-slots-left">
          <h1 className="select-slots-title">Select your slots</h1>
          <div className="calendar-wrap">
            <table className="calendar-table">
              <thead>
                <tr>
                  {DAY_NAMES.map((d) => (
                    <th key={d}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {grid.map((week, wi) => (
                  <tr key={wi}>
                    {week.map((cell, ci) => (
                      <td key={ci}>
                        {cell.type === 'empty' ? (
                          <span className="calendar-cell calendar-cell--empty">-</span>
                        ) : (
                          <button
                            type="button"
                            className={`calendar-cell calendar-cell--${cell.type}`}
                            onClick={() => toggleSlot(cell)}
                            disabled={cell.type === 'none'}
                          >
                            <span className="calendar-cell-date">{cell.dayOfMonth}</span>
                            {cell.slot ? (
                              <>
                                <span className="calendar-cell-line">Day {cell.slot.dayNumber}</span>
                                <span className="calendar-cell-line">Topic {cell.slot.topicNumber}</span>
                              </>
                            ) : null}
                          </button>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="select-slots-right">
          <div className="monthly-schedule">
            <div className="monthly-schedule-header">
              <span>Monthly Schedule</span>
              <div className="month-nav-arrows">
                <button type="button" className="month-arrow" onClick={() => changeMonth(month - 1)} aria-label="Previous month">←</button>
                <span className="month-year-label">{getMonthName(month)} {year}</span>
                <button type="button" className="month-arrow" onClick={() => changeMonth(month + 1)} aria-label="Next month">→</button>
              </div>
            </div>
            <div className="time-slots">
              {TIME_SLOTS.map((t) => (
                <div key={t} className="time-slot-item">
                  <span className="time-slot-icon">🕐</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div className="topic-legend">
              <p className="topic-legend-title">Topics</p>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <div key={n} className="topic-legend-item">
                  Day {n}: Topic {n}
                </div>
              ))}
            </div>
            <button type="button" className="selected-slots-btn" onClick={() => setShowModal(true)}>
              Selected Slots
            </button>
            <button type="button" className="submit-slots-btn" onClick={handleSubmit} disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
          <div className="month-sidebar">
            {MONTHS.map((m, i) => (
              <button
                key={m}
                type="button"
                className={`month-sidebar-item ${i + 1 === month ? 'active' : ''}`}
                onClick={() => setMonth(i + 1)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <SelectedSlotsModal
          slots={selected}
          onDelete={(slot) => {
            setSelected((prev) => prev.filter((s) => s.id !== slot.id && !(s.date === slot.date && s.dayNumber === slot.dayNumber)));
          }}
          onClose={() => setShowModal(false)}
          onOk={() => setShowModal(false)}
        />
      )}
    </AppLayout>
  );
}
