'use client';

import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

export default function ContactForm({ contact, onClose, onSave }) {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    if (contact) {
      setValue('name', contact.name);
      setValue('mobile1', contact.mobile1);
      setValue('mobile2', contact.mobile2);
      setValue('mobile3', contact.mobile3);
      setValue('mobile4', contact.mobile4);
      setValue('notes', contact.notes);
      setValue('gpsX', contact.gpsX);
      setValue('gpsY', contact.gpsY);
      setValue('mapLink', contact.mapLink);
    }
  }, [contact, setValue]);

  const onSubmit = async (data) => {
    try {
      const url = contact ? `/api/contacts/${contact._id}` : '/api/contacts';
      const method = contact ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success(contact ? 'Contact updated!' : 'Contact created!');
        onSave();
      } else {
        toast.error('Failed to save contact');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginBottom: '1rem' }}>
          {contact ? 'Edit Contact' : 'Add New Contact'}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input
              type="text"
              className="form-input"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <p style={{ color: 'red', fontSize: '0.9rem' }}>{errors.name.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number *</label>
            <input
              type="tel"
              className="form-input"
              {...register('mobile1', { required: 'Mobile number is required' })}
            />
            {errors.mobile1 && <p style={{ color: 'red', fontSize: '0.9rem' }}>{errors.mobile1.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number 2 (Optional)</label>
            <input
              type="tel"
              className="form-input"
              {...register('mobile2')}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number 3 (Optional)</label>
            <input
              type="tel"
              className="form-input"
              {...register('mobile3')}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number 4 (Optional)</label>
            <input
              type="tel"
              className="form-input"
              {...register('mobile4')}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes (Max 150 characters)</label>
            <textarea
              className="form-input form-textarea"
              maxLength={150}
              {...register('notes')}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">GPS X (Latitude)</label>
              <input
                type="number"
                step="any"
                className="form-input"
                {...register('gpsX')}
              />
            </div>

            <div className="form-group">
              <label className="form-label">GPS Y (Longitude)</label>
              <input
                type="number"
                step="any"
                className="form-input"
                {...register('gpsY')}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Google Maps Link (Optional)</label>
            <input
              type="url"
              className="form-input"
              {...register('mapLink')}
              placeholder="https://maps.google.com/..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {contact ? 'Update' : 'Save'} Contact
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}