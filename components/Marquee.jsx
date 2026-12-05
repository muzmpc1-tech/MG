const words = ['Exhibition Stands', 'Interiors', 'Brand Identity', '3D Visualization', 'Fabrication', 'Event Production', 'Installation'];

export default function Marquee() {
  return (
    <div className="band" aria-hidden="true">
      <div className="band__track">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="display">
            {i % 2 ? <em>{w}</em> : w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
