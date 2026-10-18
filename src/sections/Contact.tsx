import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { supabase } from '@/lib/supabase';

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  requests: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guests: '',
  requests: '',
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email.';
  if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.';
  if (!f.eventType) e.eventType = 'Please select an event type.';
  if (!f.eventDate) {
    e.eventDate = 'Please choose a date.';
  } else {
    const d = new Date(f.eventDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(d.getTime())) e.eventDate = 'Invalid date.';
    else if (d < today) e.eventDate = 'Date cannot be in the past.';
  }
  const g = Number(f.guests);
  if (!f.guests || Number.isNaN(g) || g < 1) e.guests = 'Please enter at least 1 guest.';
  else if (g > 5000) e.guests = 'For events above 5,000 guests, please contact us directly.';
  return e;
}

export default function Contact() {
  const info = useReveal<HTMLDivElement>();
  const formReveal = useReveal<HTMLDivElement>();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k as keyof Errors])) {
      return;
    }
    setStatus('sending');
    const { error } = await supabase.from('quote_requests').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      event_type: form.eventType,
      event_date: form.eventDate,
      guests: Number(form.guests),
      requests: form.requests.trim() || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(initialForm);
  };

  const inputCls = (bad?: string) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 placeholder-forest-950/35 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/25 ${
      bad ? 'border-red-400' : 'border-forest-200'
    }`;

  return (
    <section id="contact" className="relative overflow-hidden bg-forest-950 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 pattern-strip opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={info.ref}
          className={`mx-auto max-w-2xl text-center reveal ${info.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            Get in Touch
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            Request a Quote
          </h2>
          <p className="mt-4 text-ivory/70">
            Tell us about your event and we will respond within 24 hours.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact info card */}
          <div
            ref={formReveal.ref}
            className={`lg:col-span-2 reveal ${formReveal.revealed ? 'revealed' : ''}`}
          >
            <div className="rounded-3xl bg-forest-900/70 p-7 ring-1 ring-ivory/10">
              <h3 className="font-serif text-xl font-semibold text-ivory">
                Contact Information
              </h3>
              <ul className="mt-6 space-y-5 text-sm text-ivory/80">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                  <span>Plot 24, Mikocheni B, Dar es Salaam, Tanzania</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                  <a href="tel:+255712345678" className="hover:text-gold-400">
                    +255 712 345 678
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                  <a href="mailto:info@safariflavors.co.tz" className="hover:text-gold-400">
                    info@safariflavors.co.tz
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                  <span>Mon – Sat: 8:00 AM – 6:00 PM</span>
                </li>
              </ul>

              <a
                href="https://wa.me/255712345678"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Chat on WhatsApp
              </a>
            </div>

            {/* Map placeholder */}
            <div className="mt-6 overflow-hidden rounded-3xl ring-1 ring-ivory/10">
              <div className="relative h-56 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute left-[20%] top-0 h-full w-px bg-ivory/30" />
                  <div className="absolute left-[55%] top-0 h-full w-px bg-ivory/20" />
                  <div className="absolute left-0 top-[40%] h-px w-full bg-ivory/30" />
                  <div className="absolute left-0 top-[70%] h-px w-full bg-ivory/20" />
                  <div className="absolute right-[15%] top-[15%] h-16 w-16 rounded-full bg-gold-500/10" />
                </div>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <MapPin className="mx-auto h-8 w-8 text-gold-400" aria-hidden />
                    <p className="mt-2 text-sm font-medium text-ivory">
                      Mikocheni B, Dar es Salaam
                    </p>
                    <p className="mt-1 text-xs text-ivory/60">6.7905° S, 39.2573° E</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking form */}
          <div
            className={`lg:col-span-3 reveal ${formReveal.revealed ? 'revealed' : ''}`}
          >
            <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-9">
              {status === 'success' ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-green-100">
                    <CheckCircle2 className="h-8 w-8 text-green-600" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-forest-950">
                    Asante!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-forest-950/70">
                    Your request has been received. We will be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 rounded-full bg-forest-900 px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-800"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" error={errors.name}>
                      <input
                        className={inputCls(errors.name)}
                        placeholder="Amina Hassan"
                        value={form.name}
                        onChange={set('name')}
                      />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        className={inputCls(errors.email)}
                        placeholder="you@company.co.tz"
                        value={form.email}
                        onChange={set('email')}
                      />
                    </Field>
                    <Field label="Phone / WhatsApp" error={errors.phone}>
                      <input
                        type="tel"
                        className={inputCls(errors.phone)}
                        placeholder="+255 7XX XXX XXX"
                        value={form.phone}
                        onChange={set('phone')}
                      />
                    </Field>
                    <Field label="Event Type" error={errors.eventType}>
                      <select
                        className={inputCls(errors.eventType)}
                        value={form.eventType}
                        onChange={set('eventType')}
                      >
                        <option value="">Select event type...</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="wedding">Wedding</option>
                        <option value="birthday">Birthday</option>
                        <option value="private_party">Private Party</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>
                    <Field label="Event Date" error={errors.eventDate}>
                      <input
                        type="date"
                        className={inputCls(errors.eventDate)}
                        value={form.eventDate}
                        onChange={set('eventDate')}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </Field>
                    <Field label="Number of Guests" error={errors.guests}>
                      <input
                        type="number"
                        min={1}
                        className={inputCls(errors.guests)}
                        placeholder="150"
                        value={form.guests}
                        onChange={set('guests')}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Special Requests" error={errors.requests}>
                        <textarea
                          rows={4}
                          className={`${inputCls()} resize-none`}
                          placeholder="Venue, menu preferences, dietary needs, budget range..."
                          value={form.requests}
                          onChange={set('requests')}
                        />
                      </Field>
                    </div>
                  </div>

                  {status === 'error' && (
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      Something went wrong. Please try again or reach us on WhatsApp.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-sm font-semibold text-forest-950 shadow-lg shadow-gold-500/25 transition-all hover:-translate-y-0.5 hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-forest-950/30 border-t-forest-950" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden />
                        Send Request
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-forest-950/70">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
