import { useState, type FormEvent } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'danger'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus(null);
    window.setTimeout(() => {
      setSubmitting(false);
      setStatus({ type: 'success', text: 'Thank you for subscribing to our newsletter.' });
      setEmail('');
      window.setTimeout(() => setStatus(null), 5000);
    }, 300);
  };

  return (
    <form id="ajax_mc_form" className="subscribe-form" onSubmit={handleSubmit}>
      <div className="mc-fields">
        <input
          id="mc_email"
          className="form-control"
          type="email"
          name="mc_email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="submit" disabled={submitting} aria-label="Subscribe">
          <i className="fa-sharp fa-light fa-arrow-right-long"></i>
        </button>
      </div>
      <div className="clearfix"></div>
      {status && (
        <div
          id="mc-form-messages"
          className={`alert alert-${status.type}`}
          role="alert"
          style={{ display: 'block' }}
        >
          {status.text}
        </div>
      )}
    </form>
  );
}
