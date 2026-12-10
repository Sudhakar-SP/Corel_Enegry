import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import Button from '../common/Button.jsx';
import { therapies } from '../../data/therapies.js';
import { site } from '../../data/site.js';

const field =
  'mt-1.5 w-full rounded-md border border-forest/25 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/40 transition-colors duration-200 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold';

const empty = { name: '', phone: '', email: '', interest: '', message: '' };

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [sent, setSent] = useState(false);
  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  // No backend: submitting opens the visitor's email app with the message pre-filled.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Enquiry from ${values.name}${values.interest ? ` - ${values.interest}` : ''}`;
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone || '-'}`,
      `Email: ${values.email || '-'}`,
      `Interested in: ${values.interest || '-'}`,
      '',
      values.message,
    ].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-md border border-gold/60 bg-white p-8 sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-forest" aria-hidden="true" />
        <h3 className="mt-4 text-2xl">Your email is ready to send</h3>
        <p className="mt-3 leading-relaxed text-ink/75">
          Your email app should have opened with your message. If it did not, write to{' '}
          <a className="font-semibold text-forest underline" href={`mailto:${site.email}`}>{site.email}</a> or call{' '}
          {site.phones.map((p) => p.label).join(' / ')}.
        </p>
        <button
          type="button"
          onClick={() => { setValues(empty); setSent(false); }}
          className="mt-5 text-sm font-semibold text-forest underline"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-md border border-forest/10 bg-white p-6 shadow-sm sm:p-9">
      <h3 className="text-2xl sm:text-3xl">Send us a message</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-forest">
          Your name
          <input required autoComplete="name" value={values.name} onChange={set('name')} className={field} />
        </label>
        <label className="block text-sm font-semibold text-forest">
          Phone number
          <input type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className={field} />
        </label>
        <label className="block text-sm font-semibold text-forest sm:col-span-2">
          Email address
          <input type="email" autoComplete="email" value={values.email} onChange={set('email')} className={field} />
        </label>
        <label className="block text-sm font-semibold text-forest sm:col-span-2">
          I am interested in
          <select value={values.interest} onChange={set('interest')} className={field}>
            <option value="">Not sure yet</option>
            {therapies.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
            <option value="Learning Reiki (on-class or online)">Learning Reiki (on-class or online)</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-forest sm:col-span-2">
          Your message
          <textarea required rows={4} value={values.message} onChange={set('message')} className={`${field} resize-none`} />
        </label>
      </div>
      <Button type="submit" className="mt-6 w-full sm:w-auto">
        Send message <Send className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
