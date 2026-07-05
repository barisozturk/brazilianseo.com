import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="max-w-4xl mx-auto bg-brazil-blue text-white rounded-2xl shadow-2xl p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
        <Cookie className="w-8 h-8 text-brazil-yellow shrink-0 hidden md:block" aria-hidden="true" />
        <div className="flex-1">
          <p className="font-sans text-sm leading-relaxed text-white/90">
            We use cookies to analyze site traffic and optimize your experience on brazilianseo.com.
            By continuing, you consent to our use of cookies. Read our{' '}
            <a href="/cookies/" className="text-brazil-yellow underline hover:no-underline">
              Cookie Policy
            </a>{' '}
            for details.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 rounded-lg border border-white/30 font-sans text-sm hover:bg-white/10 transition-colors"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 rounded-lg bg-brazil-green font-sans text-sm font-semibold hover:bg-brazil-green/90 transition-colors"
          >
            Accept Cookies
          </button>
        </div>
        <button
          onClick={decline}
          className="absolute top-4 right-4 md:hidden"
          aria-label="Close cookie banner"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
