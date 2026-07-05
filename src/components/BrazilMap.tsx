import { useState } from 'react';

interface City {
  id: string;
  name: string;
  cx: number;
  cy: number;
  searchVolume: string;
  marketSize: string;
  highlight: string;
}

const cities: City[] = [
  {
    id: 'sp',
    name: 'São Paulo',
    cx: 210,
    cy: 195,
    searchVolume: '48M+ monthly searches',
    marketSize: 'Largest digital economy in LATAM',
    highlight: 'Financial & tech hub — 22M metro population',
  },
  {
    id: 'rj',
    name: 'Rio de Janeiro',
    cx: 235,
    cy: 210,
    searchVolume: '22M+ monthly searches',
    marketSize: 'Tourism & lifestyle commerce leader',
    highlight: 'Carioca culture drives unique search patterns',
  },
  {
    id: 'bh',
    name: 'Belo Horizonte',
    cx: 220,
    cy: 175,
    searchVolume: '8M+ monthly searches',
    marketSize: 'Mining & industrial B2B powerhouse',
    highlight: 'Mineiro dialect affects keyword targeting',
  },
  {
    id: 'bsb',
    name: 'Brasília',
    cx: 200,
    cy: 160,
    searchVolume: '6M+ monthly searches',
    marketSize: 'Government & institutional sector',
    highlight: 'B2G and enterprise procurement searches',
  },
  {
    id: 'poa',
    name: 'Porto Alegre',
    cx: 185,
    cy: 280,
    searchVolume: '5M+ monthly searches',
    marketSize: 'Southern Brazil gateway to Mercosur',
    highlight: 'Gaúcho market with distinct consumer behavior',
  },
];

export default function BrazilMap() {
  const [activeCity, setActiveCity] = useState<City | null>(null);

  return (
    <div className="relative max-w-2xl mx-auto">
      <svg
        viewBox="0 0 300 350"
        className="w-full h-auto"
        aria-label="Interactive map of Brazil showing key SEO markets"
      >
        <defs>
          <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#009739" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#012169" stopOpacity="0.15" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stylized Brazil outline */}
        <path
          d="M120,40 C140,35 160,45 175,55 C190,50 210,60 220,75 C235,70 250,85 255,100 C265,110 270,130 265,150 C275,165 280,185 275,205 C285,220 280,240 270,255 C275,270 265,285 250,295 C240,310 220,320 200,315 C185,325 165,330 150,320 C130,325 115,315 105,300 C90,305 75,295 70,280 C55,275 50,260 55,245 C45,230 50,210 60,195 C55,175 60,155 70,140 C65,120 75,100 90,85 C95,70 105,55 120,40 Z"
          fill="url(#mapGrad)"
          stroke="#009739"
          strokeWidth="2"
          className="transition-all duration-300"
        />

        {/* Decorative samba wave lines */}
        <path
          d="M100,180 Q150,160 200,180 T300,180"
          fill="none"
          stroke="#FEDB00"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <path
          d="M90,220 Q140,200 190,220 T290,220"
          fill="none"
          stroke="#FEDB00"
          strokeWidth="1"
          opacity="0.3"
        />

        {cities.map((city) => (
          <g key={city.id}>
            <circle
              cx={city.cx}
              cy={city.cy}
              r={activeCity?.id === city.id ? 12 : 8}
              fill={activeCity?.id === city.id ? '#FEDB00' : '#009739'}
              stroke="#012169"
              strokeWidth="2"
              className="cursor-pointer transition-all duration-300"
              filter={activeCity?.id === city.id ? 'url(#glow)' : undefined}
              onMouseEnter={() => setActiveCity(city)}
              onMouseLeave={() => setActiveCity(null)}
              onFocus={() => setActiveCity(city)}
              onBlur={() => setActiveCity(null)}
              tabIndex={0}
              role="button"
              aria-label={`${city.name}: ${city.searchVolume}`}
            />
            <text
              x={city.cx}
              y={city.cy - 16}
              textAnchor="middle"
              className="font-sans text-[10px] fill-text-dark pointer-events-none"
              style={{ fontSize: '10px', fontFamily: 'Inter, sans-serif' }}
            >
              {city.name}
            </text>
          </g>
        ))}
      </svg>

      {activeCity && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 w-full max-w-sm bg-white rounded-xl border border-brazil-green/20 p-5 shadow-xl glow-green">
          <h4 className="font-serif text-lg font-bold text-brazil-green">{activeCity.name}</h4>
          <p className="font-sans text-sm text-text-dark mt-1 font-medium">{activeCity.searchVolume}</p>
          <p className="font-sans text-sm text-muted mt-1">{activeCity.marketSize}</p>
          <p className="font-sans text-xs text-brazil-blue mt-2">{activeCity.highlight}</p>
        </div>
      )}
    </div>
  );
}
