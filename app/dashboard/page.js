'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import ContactList from '../../components/ContactList';
import ContactForm from '../../components/ContactForm';
import ContactDetail from '../../components/ContactDetail';

export default function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch('/api/contacts');
      if (response.ok) {
        const data = await response.json();
        setContacts(data);
      } else if (response.status === 401) {
        router.push('/auth/login');
      }
    } catch (error) {
      toast.error('Failed to fetch contacts');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    router.push('/auth/login');
  };

  const handleContactSave = () => {
    setShowForm(false);
    setEditingContact(null);
    fetchContacts();
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleDelete = async (contactId) => {
    if (confirm('Are you sure you want to delete this contact?')) {
      try {
        const response = await fetch(`/api/contacts/${contactId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success('Contact deleted successfully');
          fetchContacts();
        } else {
          toast.error('Failed to delete contact');
        }
      } catch (error) {
        toast.error('An error occurred');
      }
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>My Contacts</h1>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search contacts..."
          className="form-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <ContactList
        contacts={filteredContacts}
        onContactClick={setSelectedContact}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <button
        className="fab"
        onClick={() => setShowForm(true)}
        title="Add new contact"
      >
        +
      </button>

      {showForm && (
        <ContactForm
          contact={editingContact}
          onClose={() => {
            setShowForm(false);
            setEditingContact(null);
          }}
          onSave={handleContactSave}
        />
      )}

      {selectedContact && (
        <ContactDetail
          contact={selectedContact}
          onClose={() => setSelectedContact(null)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}