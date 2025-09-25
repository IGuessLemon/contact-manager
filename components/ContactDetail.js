'use client';

import { useEffect, useState } from 'react';

export default function ContactDetail({ contact, onClose, onEdit, onDelete }) {
  const [mapSrc, setMapSrc] = useState('');

  useEffect(() => {
    if (contact.gpsX && contact.gpsY) {
      setMapSrc(`https://www.google.com/maps/embed/v1/view?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&center=${contact.gpsX},${contact.gpsY}&zoom=15`);
    } else if (contact.mapLink && contact.mapLink.includes('maps.google.com')) {
      // Extract coordinates from Google Maps link if possible
      const embedSrc = contact.mapLink.replace('/maps/', '/maps/embed/v1/place?key=' + process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY + '&q=');
      setMapSrc(embedSrc);
    }
  }, [contact]);

  const handleCall = (number) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>{contact.name}</h2>
          <button onClick={onClose} className="btn btn-secondary">×</button>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Primary Mobile:</strong>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
              <span>{contact.mobile1}</span>
              <button onClick={() => handleCall(contact.mobile1)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem' }}>
                Call
              </button>
            </div>
          </div>

          {contact.mobile2 && (
            <div style={{ marginBottom: '1rem' }}>
              <strong>Mobile 2:</strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                <span>{contact.mobile2}</span>
                <button onClick={() => handleCall(contact.mobile2)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem' }}>
                  Call
                </button>
              </div>
            </div>
          )}

          {contact.mobile3 && (
            <div style={{ marginBottom: '1rem' }}>
              <strong>Mobile 3:</strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                <span>{contact.mobile3}</span>
                <button onClick={() => handleCall(contact.mobile3)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem' }}>
                  Call
                </button>
              </div>
            </div>
          )}

          {contact.mobile4 && (
            <div style={{ marginBottom: '1rem' }}>
              <strong>Mobile 4:</strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                <span>{contact.mobile4}</span>
                <button onClick={() => handleCall(contact.mobile4)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem' }}>
                  Call
                </button>
              </div>
            </div>
          )}

          {contact.notes && (
            <div style={{ marginBottom: '1rem' }}>
              <strong>Notes:</strong>
              <p style={{ marginTop: '0.5rem', padding: '0.75rem', backgroundColor: '#f7fafc', borderRadius: '8px' }}>
                {contact.notes}
              </p>
            </div>
          )}

          {(contact.gpsX && contact.gpsY) && (
            <div style={{ marginBottom: '1rem' }}>
              <strong>GPS Coordinates:</strong>
              <p style={{ marginTop: '0.5rem' }}>
                Latitude: {contact.gpsX}<br />
                Longitude: {contact.gpsY}
              </p>
            </div>
          )}

          {contact.mapLink && (
            <div style={{ marginBottom: '1rem' }}>
              <strong>Map Link:</strong>
              <div style={{ marginTop: '0.5rem' }}>
                <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>
                  Open in Google Maps
                </a>
              </div>
            </div>
          )}
        </div>

        {mapSrc && (
          <div className="map-container">
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button onClick={() => onEdit(contact)} className="btn btn-primary" style={{ flex: 1 }}>
            Edit Contact
          </button>
          <button onClick={() => onDelete(contact._id)} className="btn btn-danger">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}