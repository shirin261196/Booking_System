import { useState } from 'react';
import { deleteSlot } from '../api/client';
import './SelectedSlotsModal.css';

export default function SelectedSlotsModal({ slots, onDelete, onClose, onOk }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (slot) => {
    if (slot._id) {
      setDeletingId(slot._id);
      try {
        await deleteSlot(slot._id);
        onDelete(slot);
      } catch (err) {
        alert(err.message || 'Failed to delete');
      } finally {
        setDeletingId(null);
      }
    } else {
      onDelete(slot);
    }
  };

  const ordered = [...slots].sort((a, b) => {
    const dA = new Date(a.date);
    const dB = new Date(b.date);
    return dA - dB;
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content selected-slots-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Selected Slots</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal-body">
          <div className="selected-slots-grid">
            {ordered.map((slot, index) => (
              <div key={slot.id || slot._id || index} className="selected-slot-card">
                <span className="selected-slot-ordinal">{index + 1}{getOrdinal(index + 1)} Schedule</span>
                <div className="selected-slot-box">
                  <span className="selected-slot-date">{slot.date.split('-')[2]}</span>
                  <span className="selected-slot-label">Day {slot.dayNumber} Topic {slot.topicNumber}</span>
                </div>
                <button
                  type="button"
                  className="selected-slot-delete"
                  onClick={() => handleDelete(slot)}
                  disabled={deletingId === slot._id}
                >
                  {deletingId === slot._id ? '...' : 'Delete'}
                </button>
              </div>
            ))}
          </div>
          {ordered.length === 0 && (
            <p className="selected-slots-empty">No slots selected yet.</p>
          )}
        </div>
        <div className="modal-footer">
          <button type="button" className="modal-btn modal-btn--secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="modal-btn modal-btn--primary" onClick={onOk}>
            Ok
          </button>
        </div>
      </div>
    </div>
  );
}

function getOrdinal(n) {
  if (n % 10 === 1 && n % 100 !== 11) return 'st';
  if (n % 10 === 2 && n % 100 !== 12) return 'nd';
  if (n % 10 === 3 && n % 100 !== 13) return 'rd';
  return 'th';
}
