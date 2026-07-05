import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "We spent six months trying to crack São Paulo with a US-based agency. Brazilian SEO Agency understood within week one that Brazilians search for 'celular' not 'smartphone' — and 'frete grátis' beats 'free shipping' every time. Our organic revenue from Brazil tripled.",
    name: 'Mariana Costa',
    role: 'CMO',
    company: 'LuxeMode International',
    location: 'São Paulo, Brazil',
  },
  {
    quote:
      "Entering Brazil felt like playing football on a pitch we'd never seen. Their team mapped every regional dialect — from paulistano slang to carioca expressions — and built a Portuguese SEO strategy that actually converts. Tudo bem? More like tudo excelente.",
    name: 'James Whitfield',
    role: 'VP of Growth',
    company: 'CloudStack SaaS',
    location: 'London, UK',
  },
  {
    quote:
      "Our Nuvemshop store was invisible on Google.com.br. They secured .br backlinks from Folha and Estadão-tier publications, optimized our product schema for Brazilian e-commerce, and got us ranking #1 for our core category in Rio before Carnaval traffic hit.",
    name: 'Ana Beatriz Ferreira',
    role: 'Head of Digital',
    company: 'TropiWear Brasil',
    location: 'Rio de Janeiro, Brazil',
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    setCurrent((index + testimonials.length) % testimonials.length);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const diff = startX.current - e.clientX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1);
    }
    setIsDragging(false);
  };

  useEffect(() => {
    const interval = setInterval(() => goTo(current + 1), 8000);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div
        ref={trackRef}
        className="overflow-hidden rounded-2xl bg-white border border-brazil-green/10 p-8 lg:p-12 cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => setIsDragging(false)}
      >
        <Quote className="w-10 h-10 text-brazil-yellow mb-6" aria-hidden="true" />
        <div className="min-h-[180px]">
          <p className="font-sans text-lg lg:text-xl text-text-dark leading-relaxed italic">
            "{testimonials[current].quote}"
          </p>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full gradient-brazil flex items-center justify-center text-white font-serif font-bold text-lg">
            {testimonials[current].name.charAt(0)}
          </div>
          <div>
            <p className="font-sans font-semibold text-text-dark">{testimonials[current].name}</p>
            <p className="font-sans text-sm text-muted">
              {testimonials[current].role}, {testimonials[current].company}
            </p>
            <p className="font-sans text-xs text-brazil-green">{testimonials[current].location}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={() => goTo(current - 1)}
          className="p-2 rounded-full border border-brazil-green/20 hover:bg-brazil-green hover:text-white transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current ? 'bg-brazil-green w-8' : 'bg-brazil-green/30'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={() => goTo(current + 1)}
          className="p-2 rounded-full border border-brazil-green/20 hover:bg-brazil-green hover:text-white transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
