export default function ContactList({ contacts, onContactClick, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
        <p>No contacts found. Add your first contact!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      {contacts.map((contact) => (
        <div key={contact._id} className="contact-card">
          <div onClick={() => onContactClick(contact)} style={{ cursor: 'pointer' }}>
            <div className="contact-name">{contact.name}</div>
            <div className="contact-mobile">{contact.mobile1}</div>
            {contact.notes && (
              <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                {contact.notes}
              </div>
            )}
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => onEdit(contact)}
              className="btn btn-secondary"
              style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(contact._id)}
              className="btn btn-danger"
              style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
