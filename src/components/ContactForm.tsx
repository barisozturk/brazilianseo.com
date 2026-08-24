import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch('https://formspree.io/f/xqenglqv', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  const [focused, setFocused] = useState<string | null>(null);

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-brazil-green mx-auto mb-4" />
        <h3 className="font-serif text-2xl font-bold text-text-dark mb-2">Message Received!</h3>
        <p className="font-sans text-muted">Tudo bem! Our team will respond within one business day.</p>
      </div>
    );
  }

  const inputClass = (name: string) =>
    `w-full px-4 py-3 rounded-xl border-2 bg-white font-sans text-text-dark transition-all outline-none ${
      focused === name
        ? 'border-brazil-green shadow-[0_0_0_3px_rgba(0,151,57,0.15)]'
        : 'border-gray-200'
    }`;

  return (
    <form
      action="https://formspree.io/f/xqenglqv"
      method="POST"
      className="space-y-6"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="_formsource" value="brazilianseo.com" />

      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className={inputClass('name')}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className={inputClass('email')}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">Message (optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass('message')}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
        />
      </div>

{error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Something went wrong sending that. Please try again, or email us directly.
        </p>
      )}
      <motion.button
        disabled={submitting} whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-accent-red text-white font-sans font-semibold rounded-xl hover:bg-accent-red/90 transition-colors"
      >
        <Send className="w-5 h-5" />
        Send Message
      </motion.button>
    </form>
  );
}
