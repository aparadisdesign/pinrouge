import { useState } from 'react';
import type { FormEvent } from 'react';
import './InquiryForm.css';

interface InquiryFormProps {
  pieceName?: string;
}

const FORMSPREE_URL = 'https://formspree.io/f/FORM_ID_HERE';

function InquiryForm({ pieceName }: InquiryFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    piece: pieceName ?? '',
    message: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', piece: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="inquiry-form-success">
        <h3>Thank you for your inquiry</h3>
        <p>We'll be in touch soon to discuss your project.</p>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-field">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      <div className="inquiry-field">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div className="inquiry-field">
        <label htmlFor="piece">Piece of Interest <span className="inquiry-optional">(optional)</span></label>
        <input
          type="text"
          id="piece"
          name="piece"
          value={formData.piece}
          onChange={handleChange}
        />
      </div>
      <div className="inquiry-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
        />
      </div>
      {status === 'error' && (
        <p className="inquiry-error">Something went wrong. Please try again or email us directly.</p>
      )}
      <button
        type="submit"
        className="inquiry-submit"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}

export default InquiryForm;
