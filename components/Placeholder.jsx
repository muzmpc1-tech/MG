// Blueprint-style line drawings shown until real project photography is added.

const drawings = {
  exhibition: (
    <>
      <polygon points="80,205 200,265 320,205 200,145" />
      <polyline points="80,205 80,213 200,273 320,213 320,205" />
      <line x1="200" y1="265" x2="200" y2="273" />
      <polygon points="80,205 80,85 200,25 200,145" className="fill" />
      <polygon points="200,145 200,25 320,85 320,205" />
      <polygon points="215,120 215,60 300,102 300,162" className="glow" />
      <polygon points="150,220 150,190 190,210 190,240" />
      <polyline points="150,190 170,180 210,200 190,210" />
      <line x1="210" y1="200" x2="210" y2="230" />
      <line x1="190" y1="240" x2="210" y2="230" />
      {[100, 120, 140, 160, 180].map((x) => (
        <line key={x} x1={x} y1={195 - (x - 80) / 2} x2={x} y2={95 - (x - 80) / 2} className="thin" />
      ))}
    </>
  ),
  interior: (
    <>
      <rect x="40" y="35" width="320" height="230" />
      <rect x="140" y="100" width="120" height="95" className="fill" />
      <line x1="40" y1="35" x2="140" y2="100" />
      <line x1="360" y1="35" x2="260" y2="100" />
      <line x1="40" y1="265" x2="140" y2="195" />
      <line x1="360" y1="265" x2="260" y2="195" />
      {[155, 170, 185, 200, 215, 230, 245].map((x) => (
        <line key={x} x1={x} y1="108" x2={x} y2="187" className="thin" />
      ))}
      <line x1="200" y1="35" x2="200" y2="62" className="thin" />
      <ellipse cx="200" cy="68" rx="14" ry="6" className="glow" />
      <polygon points="70,250 70,205 120,180 120,222" />
      <polygon points="290,222 290,180 330,205 330,250" />
      <polyline points="160,235 240,235 255,250 145,250 160,235" />
    </>
  ),
  branding: (
    <>
      <circle cx="200" cy="150" r="95" className="thin" />
      <circle cx="200" cy="150" r="62" />
      <circle cx="200" cy="150" r="30" className="glow" />
      <rect x="138" y="88" width="124" height="124" className="thin" transform="rotate(45 200 150)" />
      <line x1="60" y1="150" x2="340" y2="150" className="thin" />
      <line x1="200" y1="20" x2="200" y2="280" className="thin" />
      <path d="M170 182 L200 112 L230 182" />
      <line x1="182" y1="155" x2="218" y2="155" />
    </>
  ),
  events: (
    <>
      <line x1="40" y1="55" x2="360" y2="55" />
      <line x1="40" y1="70" x2="360" y2="70" />
      <polyline
        points={Array.from({ length: 17 }, (_, i) => `${40 + i * 20},${i % 2 ? 70 : 55}`).join(' ')}
        className="thin"
      />
      <line x1="50" y1="70" x2="50" y2="230" />
      <line x1="350" y1="70" x2="350" y2="230" />
      <rect x="120" y="95" width="160" height="90" className="glow" />
      <polygon points="80,230 320,230 340,250 60,250" className="fill" />
      {[110, 200, 290].map((x) => (
        <polygon key={x} points={`${x},72 ${x - 34},228 ${x + 34},228`} className="beam" />
      ))}
    </>
  ),
  visualization: (
    <>
      <polygon points="200,60 290,110 200,160 110,110" />
      <polyline points="110,110 110,210 200,260 290,210 290,110" />
      <line x1="200" y1="160" x2="200" y2="260" />
      <polyline points="110,210 200,160 290,210" className="thin" strokeDasharray="4 6" />
      <line x1="200" y1="60" x2="200" y2="160" className="thin" strokeDasharray="4 6" />
      <circle cx="310" cy="70" r="26" className="glow" />
      <ellipse cx="310" cy="70" rx="26" ry="9" className="thin" />
      <ellipse cx="310" cy="70" rx="9" ry="26" className="thin" />
    </>
  ),
  technical: (
    <>
      <rect x="90" y="70" width="220" height="150" />
      <rect x="110" y="90" width="80" height="110" className="fill" />
      <circle cx="250" cy="110" r="22" className="glow" />
      <circle cx="250" cy="180" r="10" />
      <circle cx="285" cy="180" r="10" />
      <line x1="90" y1="245" x2="310" y2="245" className="thin" />
      <line x1="90" y1="238" x2="90" y2="252" className="thin" />
      <line x1="310" y1="238" x2="310" y2="252" className="thin" />
      <line x1="335" y1="70" x2="335" y2="220" className="thin" />
      <line x1="328" y1="70" x2="342" y2="70" className="thin" />
      <line x1="328" y1="220" x2="342" y2="220" className="thin" />
      <text x="200" y="265" textAnchor="middle">2400</text>
      <text x="352" y="150" textAnchor="middle" transform="rotate(90 352 150)">1200</text>
    </>
  ),
};

export default function Placeholder({ category = 'exhibition', label }) {
  const drawing = drawings[category] || drawings.exhibition;
  return (
    <div className="placeholder" role="img" aria-label={label || 'Project image coming soon'}>
      <div className="placeholder__grid" aria-hidden="true" />
      <svg className="placeholder__art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {drawing}
      </svg>
      <span className="placeholder__label">{label || 'Project imagery coming soon'}</span>
    </div>
  );
}
