import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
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
      onSubmit={() => setSubmitted(true)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block font-sans text-sm font-medium text-text-dark mb-2">
            Full Name
          </label>
          <motion.input
            whileFocus={{ scale: 1.01 }}
            type="text"
            id="name"
            name="name"
            required
            className={inputClass('name')}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="company" className="block font-sans text-sm font-medium text-text-dark mb-2">
            Company
          </label>
          <motion.input
            whileFocus={{ scale: 1.01 }}
            type="text"
            id="company"
            name="company"
            required
            className={inputClass('company')}
            onFocus={() => setFocused('company')}
            onBlur={() => setFocused(null)}
            placeholder="Your company name"
          />
        </div>
      </div>

      <div>
        <label htmlFor="website" className="block font-sans text-sm font-medium text-text-dark mb-2">
          Website
        </label>
        <motion.input
          whileFocus={{ scale: 1.01 }}
          type="url"
          id="website"
          name="website"
          required
          className={inputClass('website')}
          onFocus={() => setFocused('website')}
          onBlur={() => setFocused(null)}
          placeholder="https://yourwebsite.com"
        />
      </div>

      <div>
        <label htmlFor="market" className="block font-sans text-sm font-medium text-text-dark mb-2">
          Target Market
        </label>
        <select
          id="market"
          name="market"
          required
          className={inputClass('market')}
          onFocus={() => setFocused('market')}
          onBlur={() => setFocused(null)}
        >
          <option value="">Select your target market</option>
          <option value="Brazil">Brazil</option>
          <option value="LATAM">LATAM</option>
          <option value="Global">Global</option>
        </select>
      </div>

      <div>
        <label htmlFor="goal" className="block font-sans text-sm font-medium text-text-dark mb-2">
          Goal
        </label>
        <motion.textarea
          whileFocus={{ scale: 1.005 }}
          id="goal"
          name="goal"
          required
          rows={5}
          className={inputClass('goal')}
          onFocus={() => setFocused('goal')}
          onBlur={() => setFocused(null)}
          placeholder="Tell us about your Brazilian SEO goals — rankings, traffic, market entry..."
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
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
