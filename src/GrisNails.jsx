import { useState, useEffect, useRef, useCallback } from "react";

// ─── Lucide-style SVG Icons ───────────────────────────────────────────────────
const Icon = ({ d, size = 18, stroke = "currentColor", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const Icons = {
  MapPin:    "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
  Clock:     "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 5v5l3 3",
  Phone:     "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z",
  Instagram: "M16 2H8C4.7 2 2 4.7 2 8v8c0 3.3 2.7 6 6 6h8c3.3 0 6-2.7 6-6V8c0-3.3-2.7-6-6-6zm4 14c0 2.2-1.8 4-4 4H8c-2.2 0-4-1.8-4-4V8c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v8zm-8-9a5 5 0 1 0 0 10A5 5 0 0 0 12 7zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.5-9a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  X:         "M18 6L6 18M6 6l12 12",
  ChevronL:  "M15 18l-6-6 6-6",
  ChevronR:  "M9 6l6 6-6 6",
  Star:      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  Sparkle:   "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z",
  ArrowR:    "M5 12h14M12 5l7 7-7 7",
  Menu:      "M3 6h18M3 12h18M3 18h18",
  Nails:     "M7 3C5.3 3 4 4.3 4 6v12c0 1.7 1.3 3 3 3s3-1.3 3-3V6c0-1.7-1.3-3-3-3zm5-1c-1.7 0-3 1.3-3 3v14c0 1.7 1.3 3 3 3s3-1.3 3-3V5c0-1.7-1.3-3-3-3zm5 2c-1.7 0-3 1.3-3 3v10c0 1.7 1.3 3 3 3s3-1.3 3-3V7c0-1.7-1.3-3-3-3z",
  Gem:       "M2.7 10.3L12 21l9.3-10.7L17 3H7L2.7 10.3zM7 3l5 7.3L17 3M2.7 10.3h18.6",
  Brush:     "M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08M5 20l-3 3M7.5 17.5l-5 5M9 16l-5 5M10.5 14.5l-5 5",
  Flower:    "M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0-6C10.3 2 9 3.3 9 5s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm0 14c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zM6 6c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm12 0c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3z",
  Eye:       "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  Scissors:  "M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12",
};

// ─── Global CSS ───────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black:  #080607;
    --deep:   #100c0e;
    --card:   #181214;
    --card2:  #1e171a;
    --border: rgba(220,150,170,0.1);
    --border2:rgba(220,150,170,0.2);
    --pink:   #c4607a;
    --rose:   #a8475f;
    --gold:   #c9a97a;
    --muted:  rgba(240,220,225,0.4);
    --soft:   rgba(240,220,225,0.65);
    --light:  #f0dce1;
    --white:  #faf5f6;
  }

  html { scroll-behavior: smooth; font-size: 16px; }
  body {
    background: var(--black);
    color: var(--light);
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  .serif { font-family: 'Playfair Display', serif; }
  .sans  { font-family: 'Jost', sans-serif; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: var(--black); }
  ::-webkit-scrollbar-thumb { background: var(--rose); border-radius: 2px; }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes float    { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
  @keyframes marquee  { from { transform:translateX(0); } to { transform:translateX(-50%); } }
  @keyframes shimmer  { 0% { background-position:-200% center; } 100% { background-position:200% center; } }
  @keyframes scaleIn  { from { opacity:0; transform:scale(.96); } to { opacity:1; transform:scale(1); } }
  @keyframes slideUp  { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }

  .shimmer {
    background: linear-gradient(90deg, var(--light) 0%, var(--gold) 45%, var(--pink) 55%, var(--light) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 5s linear infinite;
  }

  .glass {
    background: rgba(24,18,20,0.75);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid var(--border);
  }

  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: 'Jost', sans-serif; font-weight: 400;
    font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
    padding: 13px 28px; border-radius: 40px; cursor: pointer;
    text-decoration: none; transition: all 0.35s cubic-bezier(.22,1,.36,1);
    border: none; white-space: nowrap;
  }
  .btn-pink {
    background: linear-gradient(135deg, var(--rose) 0%, var(--pink) 100%);
    color: #fff; box-shadow: 0 4px 20px rgba(196,96,122,0.2);
  }
  .btn-pink:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(196,96,122,0.35); filter: brightness(1.05); }

  .btn-ghost {
    background: transparent; color: var(--soft);
    border: 1px solid var(--border2);
  }
  .btn-ghost:hover { border-color: var(--pink); color: var(--pink); transform: translateY(-2px); }

  .tag {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(196,96,122,0.08); border: 1px solid rgba(196,96,122,0.2);
    border-radius: 40px; padding: 4px 16px;
    font-size: 9px; letter-spacing: 0.35em; color: var(--pink); text-transform: uppercase;
    font-family: 'Jost', sans-serif;
  }

  /* Modal */
  .modal-bg {
    position: fixed; inset: 0; z-index: 500;
    background: rgba(8,6,7,0.88);
    backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center;
    padding: 24px; animation: fadeIn 0.25s ease;
  }
  .modal-box {
    background: var(--card); border: 1px solid var(--border2);
    border-radius: 24px; width: 100%; max-width: 520px;
    max-height: 90vh; overflow-y: auto;
    animation: scaleIn 0.3s cubic-bezier(.22,1,.36,1);
    position: relative;
  }

  /* Nav link */
  .nav-link {
    background: none; border: none; color: var(--muted);
    font-size: 10.5px; letter-spacing: 0.18em; text-transform: uppercase;
    cursor: pointer; font-family: 'Jost', sans-serif; font-weight: 400;
    padding: 4px 0; transition: color 0.25s; position: relative;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: -2px; left: 0;
    width: 0; height: 1px; background: var(--pink); transition: width 0.3s;
  }
  .nav-link:hover { color: var(--light); }
  .nav-link:hover::after { width: 100%; }

  /* Service card */
  .svc-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 28px 24px; cursor: pointer;
    transition: all 0.35s cubic-bezier(.22,1,.36,1);
  }
  .svc-card:hover {
    background: var(--card2); border-color: var(--border2);
    transform: translateY(-5px);
    box-shadow: 0 16px 48px rgba(0,0,0,0.35), 0 0 0 1px rgba(196,96,122,0.12);
  }

  /* Gallery item */
  .gal-item { break-inside: avoid; margin-bottom: 12px; border-radius: 14px; overflow: hidden; position: relative; cursor: pointer; }
  .gal-item img { width: 100%; display: block; transition: transform 0.5s cubic-bezier(.22,1,.36,1), filter 0.4s; }
  .gal-item:hover img { transform: scale(1.04); filter: brightness(0.72); }
  .gal-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; opacity: 0; transition: opacity 0.3s; }
  .gal-item:hover .gal-overlay { opacity: 1; }

  /* Testimonial */
  .testi-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 28px 24px;
    transition: all 0.35s; flex-shrink: 0; width: 320px;
  }
  .testi-card.active { border-color: var(--border2); transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.3); }

  /* Hours table */
  .hours-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border); }
  .hours-row:last-child { border-bottom: none; }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .show-mobile { display: flex !important; }
    nav { padding: 14px 20px !important; }
  }
  @media (min-width: 769px) {
    .show-mobile { display: none !important; }
  }
`;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const WA = (msg = "Hola! Me gustaría agendar una cita en Gris Nails 💅") =>
  `https://wa.me/5215512345678?text=${encodeURIComponent(msg)}`;

function useInView(t = 0.12) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: t });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function Modal({ open, onClose, children }) {
  useEffect(() => {
    const fn = e => e.key === "Escape" && onClose();
    if (open) { document.addEventListener("keydown", fn); document.body.style.overflow = "hidden"; }
    return () => { document.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.07)", border: "1px solid var(--border2)", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", color: "var(--soft)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10, transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--pink)"; e.currentTarget.style.color = "var(--pink)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.color = "var(--soft)"; }}>
          <Icon d={Icons.X} size={15} />
        </button>
        {children}
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [mOpen, setMOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMOpen(false); };
  const links = [{ l: "Servicios", id: "servicios" }, { l: "Galería", id: "galeria" }, { l: "Nosotras", id: "nosotras" }, { l: "Reseñas", id: "resenas" }, { l: "Contacto", id: "contacto" }];

  return (
    <>
      <style>{CSS}</style>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "space-between", padding: scrolled ? "12px 48px" : "22px 48px", background: scrolled ? "rgba(8,6,7,0.94)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid var(--border)" : "none", transition: "all 0.45s cubic-bezier(.22,1,.36,1)" }}>
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
          <div className="serif" style={{ fontSize: 22, fontWeight: 400, color: "var(--light)", letterSpacing: "0.03em", lineHeight: 1 }}>
            Gris <em style={{ color: "var(--pink)" }}>Nails</em>
          </div>
          <div style={{ fontSize: 7.5, letterSpacing: "0.45em", color: "var(--muted)", textTransform: "uppercase", marginTop: 2 }}>Studio · CDMX</div>
        </button>

        {/* Desktop */}
        <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map(({ l, id }) => <button key={id} onClick={() => go(id)} className="nav-link">{l}</button>)}
          <button onClick={onBook} className="btn btn-pink" style={{ marginLeft: 8 }}>
            <Icon d={Icons.Sparkle} size={14} /> Agendar Cita
          </button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMOpen(!mOpen)} className="show-mobile" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--light)", padding: 4 }}>
          <Icon d={mOpen ? Icons.X : Icons.Menu} size={22} />
        </button>
      </nav>

      {/* Mobile drawer */}
      {mOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 199, background: "rgba(8,6,7,0.97)", backdropFilter: "blur(20px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, animation: "fadeIn 0.2s ease" }}>
          {links.map(({ l, id }) => (
            <button key={id} onClick={() => go(id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--light)", fontFamily: "'Playfair Display', serif", fontSize: 30, fontStyle: "italic", fontWeight: 300 }}>{l}</button>
          ))}
          <button onClick={() => { onBook(); setMOpen(false); }} className="btn btn-pink" style={{ marginTop: 8 }}>
            <Icon d={Icons.Sparkle} size={14} /> Agendar Cita
          </button>
        </div>
      )}
    </>
  );
}

// ─── Booking Modal ────────────────────────────────────────────────────────────
function BookingModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ padding: "40px 36px" }}>
        <div className="tag" style={{ marginBottom: 20 }}>✦ Agendar Cita</div>
        <h2 className="serif" style={{ fontSize: 28, fontWeight: 400, marginBottom: 8 }}>
          Reserva tu <em style={{ color: "var(--pink)" }}>lugar</em>
        </h2>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 28, lineHeight: 1.8 }}>
          Escríbenos por WhatsApp o llámanos para agendar tu cita. Atención personalizada garantizada.
        </p>

        {/* Hours */}
        <div style={{ background: "var(--card2)", borderRadius: 14, padding: "20px 20px", marginBottom: 24, border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 9, letterSpacing: "0.3em", color: "var(--pink)", textTransform: "uppercase", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon d={Icons.Clock} size={13} /> Horarios
          </div>
          {[["Lunes",    "11:00 – 18:00"], ["Martes",   "11:00 – 18:00"], ["Miércoles","Cerrado"],
            ["Jueves",   "11:00 – 18:00"], ["Viernes",  "11:00 – 18:00"], ["Sábado",   "11:00 – 18:00"], ["Domingo",  "Cerrado"]].map(([d, h]) => (
            <div key={d} className="hours-row">
              <span style={{ fontSize: 12, color: "var(--soft)", fontWeight: 300 }}>{d}</span>
              <span style={{ fontSize: 12, color: h === "Cerrado" ? "var(--muted)" : "var(--pink)", fontWeight: 400 }}>{h}</span>
            </div>
          ))}
        </div>

        {/* Address */}
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 28, padding: "16px", background: "var(--card2)", borderRadius: 12, border: "1px solid var(--border)" }}>
          <Icon d={Icons.MapPin} size={16} stroke="var(--pink)" />
          <div>
            <div style={{ fontSize: 10, color: "var(--pink)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Dirección</div>
            <div style={{ fontSize: 13, color: "var(--soft)", lineHeight: 1.6 }}>Opichen & Sacalum 178,<br />Ciudad de México 14240</div>
          </div>
        </div>

        <a href={WA()} target="_blank" rel="noreferrer" className="btn btn-pink" style={{ width: "100%", justifyContent: "center", fontSize: 12, padding: "15px" }}>
          <Icon d={Icons.Phone} size={15} /> Agendar por WhatsApp
        </a>
      </div>
    </Modal>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const HERO_IMGS = [
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1600&q=85&auto=format",
  "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=1600&q=85&auto=format",
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=1600&q=85&auto=format",
];

function Hero({ onBook }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % HERO_IMGS.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ position: "relative", height: "100svh", minHeight: 580, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {HERO_IMGS.map((src, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center", opacity: i === idx ? 1 : 0, transition: "opacity 2s ease", zIndex: 0 }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,6,7,.55) 0%, rgba(8,6,7,.2) 40%, rgba(8,6,7,.75) 100%)", zIndex: 1 }} />

      {/* Subtle ring */}
      <div style={{ position: "absolute", width: "min(70vw,560px)", height: "min(70vw,560px)", borderRadius: "50%", border: "1px solid rgba(196,96,122,0.07)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 1, animation: "float 10s ease-in-out infinite" }} />

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "80px 24px 40px", maxWidth: 700, width: "100%" }}>
        <div className="serif" style={{ fontSize: "clamp(3.2rem,9vw,6.5rem)", fontWeight: 300, lineHeight: 1.05, marginBottom: 20, animation: "fadeUp 1s .3s both" }}>
          Elegance in<br />
          <em className="shimmer">every detail</em>
        </div>
        <p style={{ fontSize: "clamp(13px,1.8vw,15px)", color: "rgba(240,220,225,0.65)", marginBottom: 44, lineHeight: 1.9, fontWeight: 300, animation: "fadeUp 1s .5s both" }}>
          Luxury nail art diseñado para expresar tu estilo único.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 1s .7s both" }}>
          <button onClick={() => document.getElementById("galeria")?.scrollIntoView({ behavior: "smooth" })} className="btn btn-ghost">
            Ver Diseños <Icon d={Icons.ArrowR} size={15} />
          </button>
          <button onClick={onBook} className="btn btn-pink">
            <Icon d={Icons.Sparkle} size={14} /> Agendar Cita
          </button>
        </div>
      </div>

      {/* Slide dots */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 2 }}>
        {HERO_IMGS.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 22 : 6, height: 6, borderRadius: 3, background: i === idx ? "var(--pink)" : "rgba(240,220,225,0.25)", border: "none", cursor: "pointer", transition: "all .4s", padding: 0 }} />
        ))}
      </div>

      {/* Scroll cue */}
      <div style={{ position: "absolute", bottom: 28, right: 36, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, zIndex: 2, animation: "float 2.5s ease-in-out infinite" }}>
        <span style={{ fontSize: 8, letterSpacing: ".35em", color: "var(--muted)", textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
        <div style={{ width: 1, height: 32, background: "linear-gradient(to bottom, var(--pink), transparent)" }} />
      </div>
    </section>
  );
}

// ─── Marquee ──────────────────────────────────────────────────────────────────
function Marquee() {
  const items = ["Nail Art", "Gelish", "Acrílico", "Soft Gel", "Russian Manicure", "Pedicura", "Laminado de Ceja", "Rubber", "Calcio", "Esmaltado"];
  const rep = [...items, ...items, ...items];
  return (
    <div style={{ overflow: "hidden", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "13px 0", background: "var(--deep)" }}>
      <div style={{ display: "flex", animation: "marquee 35s linear infinite", width: "max-content" }}>
        {rep.map((t, i) => (
          <span key={i} style={{ whiteSpace: "nowrap", padding: "0 28px", fontSize: 10, letterSpacing: ".28em", textTransform: "uppercase", color: "var(--muted)", display: "flex", alignItems: "center", gap: 28 }}>
            {t} <span style={{ color: "var(--pink)", fontSize: 7 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About({ onBook }) {
  const [ref, v] = useInView();
  return (
    <section id="nosotras" style={{ padding: "110px 48px", maxWidth: 1280, margin: "0 auto" }}>
      <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="about-grid">
        <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateX(-32px)", transition: "all 1s cubic-bezier(.22,1,.36,1)" }}>
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: 20, overflow: "hidden", aspectRatio: "3/4" }}>
              <img src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&auto=format" alt="Gris Nails" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div className="glass" style={{ position: "absolute", bottom: -20, right: -20, borderRadius: 16, padding: "18px 22px", animation: "float 5s ease-in-out infinite" }}>
              <div className="serif" style={{ fontSize: 34, color: "var(--pink)", fontStyle: "italic", lineHeight: 1 }}>500+</div>
              <div style={{ fontSize: 9, letterSpacing: ".22em", color: "var(--muted)", textTransform: "uppercase", marginTop: 4 }}>Clientas felices</div>
            </div>
          </div>
        </div>
        <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateX(32px)", transition: "all 1s cubic-bezier(.22,1,.36,1) .15s" }}>
          <div className="tag" style={{ marginBottom: 20 }}>✦ Sobre Nosotras</div>
          <h2 className="serif" style={{ fontSize: "clamp(2.2rem,3.5vw,3rem)", fontWeight: 300, lineHeight: 1.12, marginBottom: 22 }}>
            Arte en cada<br /><em style={{ color: "var(--pink)" }}>detalle perfecto</em>
          </h2>
          <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.95, marginBottom: 16, fontWeight: 300 }}>
            En Gris Nails creemos que las uñas son una extensión de tu personalidad. Cada diseño nace de la atención meticulosa al detalle, materiales de alta calidad y pasión por el nail art.
          </p>
          <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.95, marginBottom: 36, fontWeight: 300 }}>
            Nuestro studio en CDMX es un espacio donde el lujo se encuentra con la creatividad. Una experiencia personalizada que va más allá de la manicura.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 36 }}>
            {[["5 ★", "Calificación"], ["3+", "Años"], ["50+", "Diseños"], ["100%", "Premium"]].map(([n, l]) => (
              <div key={l} style={{ borderLeft: "2px solid var(--rose)", paddingLeft: 14 }}>
                <div className="serif" style={{ fontSize: 26, fontStyle: "italic", color: "var(--light)" }}>{n}</div>
                <div style={{ fontSize: 9.5, color: "var(--muted)", letterSpacing: ".18em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
          <button onClick={onBook} className="btn btn-pink"><Icon d={Icons.Sparkle} size={14} /> Agendar mi Cita</button>
        </div>
      </div>
      <style>{`@media(max-width:768px){ .about-grid{ grid-template-columns:1fr !important; gap:40px !important; } }`}</style>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
const SERVICES = [
  { icon: Icons.Nails,   name: "Uñas Acrílicas",       desc: "Extensiones de acrílico con acabados impecables. Duración y elegancia garantizadas.", price: "desde $350" },
  { icon: Icons.Gem,     name: "Gel Semipermanente",    desc: "Gelish de larga duración. Brillo intenso que dura hasta 3 semanas sin levantarse.", price: "desde $280" },
  { icon: Icons.Flower,  name: "Manicura",              desc: "Manicura clásica o francesa. Cuidado completo de manos con acabado profesional.", price: "desde $180" },
  { icon: Icons.Brush,   name: "Rubber",                desc: "Base rubber flexible que protege la uña natural y da mayor adherencia al gel.", price: "desde $320" },
  { icon: Icons.Sparkle, name: "Calcio",                desc: "Tratamiento fortalecedor con calcio. Ideal para uñas frágiles o dañadas.", price: "desde $150" },
  { icon: Icons.Nails,   name: "Esmaltado",             desc: "Esmaltado tradicional o semipermanente. Colores de temporada, acabado perfecto.", price: "desde $120" },
  { icon: Icons.Flower,  name: "Pedicura",              desc: "Experiencia completa: exfoliación, masaje y esmaltado. Lujo para tus pies.", price: "desde $320" },
  { icon: Icons.Gem,     name: "Acripié",               desc: "Uñas acrílicas para pies. Extensiones duraderas con diseño personalizado.", price: "desde $380" },
  { icon: Icons.Eye,     name: "Laminado de Ceja",      desc: "Define y fija tus cejas con la técnica de laminado. Resultado natural y duradero.", price: "desde $280" },
];

function Services({ onService }) {
  const [ref, v] = useInView();
  return (
    <section id="servicios" style={{ padding: "110px 48px", background: "var(--deep)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 64, opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "all .8s ease" }}>
          <div className="tag" style={{ marginBottom: 18 }}>✦ Servicios</div>
          <h2 className="serif" style={{ fontSize: "clamp(2.2rem,3.5vw,3rem)", fontWeight: 300, lineHeight: 1.12 }}>
            Cada servicio,<br /><em style={{ color: "var(--pink)" }}>una experiencia</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 18 }}>
          {SERVICES.map((s, i) => (
            <div key={s.name} className="svc-card" onClick={() => onService(s)}
              style={{ opacity: v ? 1 : 0, animation: v ? `fadeUp .65s ${i * .07}s both` : "none" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(196,96,122,0.1)", border: "1px solid rgba(196,96,122,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, color: "var(--pink)" }}>
                <Icon d={s.icon} size={20} />
              </div>
              <h3 className="serif" style={{ fontSize: 18, fontWeight: 400, marginBottom: 8, fontStyle: "italic" }}>{s.name}</h3>
              <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.75, marginBottom: 16, fontWeight: 300 }}>{s.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12.5, color: "var(--pink)" }}>{s.price}</span>
                <span style={{ fontSize: 9.5, color: "var(--muted)", letterSpacing: ".15em", textTransform: "uppercase" }}>Ver más →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceModal({ svc, open, onClose, onBook }) {
  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ padding: "40px 36px" }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(196,96,122,0.1)", border: "1px solid rgba(196,96,122,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, color: "var(--pink)" }}>
          {svc && <Icon d={svc.icon} size={24} />}
        </div>
        <div className="tag" style={{ marginBottom: 14 }}>✦ Servicio</div>
        <h2 className="serif" style={{ fontSize: 28, fontWeight: 400, marginBottom: 10, fontStyle: "italic" }}>{svc?.name}</h2>
        <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.85, marginBottom: 24, fontWeight: 300 }}>{svc?.desc}</p>
        <div style={{ background: "var(--card2)", borderRadius: 12, padding: "16px 20px", marginBottom: 28, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "var(--muted)", letterSpacing: ".15em", textTransform: "uppercase" }}>Precio</span>
          <span style={{ fontSize: 18, color: "var(--pink)", fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>{svc?.price}</span>
        </div>
        <button onClick={() => { onClose(); onBook(); }} className="btn btn-pink" style={{ width: "100%", justifyContent: "center" }}>
          <Icon d={Icons.Sparkle} size={14} /> Agendar este servicio
        </button>
      </div>
    </Modal>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
const NAIL_IMGS = [
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&auto=format", cat: "Nude" },
  { src: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&q=80&auto=format", cat: "French" },
  { src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80&auto=format", cat: "Glitter" },
  { src: "https://images.unsplash.com/photo-1604654894611-6973b7069b37?w=600&q=80&auto=format", cat: "Luxury" },
  { src: "https://images.unsplash.com/photo-1604654894612-4b4a7b3e7b20?w=600&q=80&auto=format", cat: "Elegante" },
  { src: "https://images.unsplash.com/photo-1604902396831-aca29e19b068?w=600&q=80&auto=format", cat: "Nude" },
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&auto=format", cat: "Minimalista" },
  { src: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&q=80&auto=format", cat: "French" },
  { src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80&auto=format", cat: "Custom" },
  { src: "https://images.unsplash.com/photo-1604654894611-6973b7069b37?w=600&q=80&auto=format", cat: "Glitter" },
  { src: "https://images.unsplash.com/photo-1604654894612-4b4a7b3e7b20?w=600&q=80&auto=format", cat: "Luxury" },
  { src: "https://images.unsplash.com/photo-1604902396831-aca29e19b068?w=600&q=80&auto=format", cat: "Elegante" },
];
const CATS = ["Todos", "Nude", "French", "Glitter", "Luxury", "Elegante", "Minimalista", "Custom"];

function Gallery() {
  const [ref, v] = useInView();
  const [cat, setCat] = useState("Todos");
  const [lb, setLb] = useState(null);
  const filtered = cat === "Todos" ? NAIL_IMGS : NAIL_IMGS.filter(g => g.cat === cat);

  return (
    <section id="galeria" style={{ padding: "110px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 52, opacity: v ? 1 : 0, transition: "all .8s ease", transform: v ? "none" : "translateY(20px)" }}>
          <div className="tag" style={{ marginBottom: 18 }}>✦ Galería</div>
          <h2 className="serif" style={{ fontSize: "clamp(2.2rem,3.5vw,3rem)", fontWeight: 300, marginBottom: 28 }}>
            Nuestro <em style={{ color: "var(--pink)" }}>portafolio</em>
          </h2>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                style={{ background: cat === c ? "linear-gradient(135deg,var(--rose),var(--pink))" : "transparent", border: `1px solid ${cat === c ? "transparent" : "var(--border2)"}`, color: cat === c ? "#fff" : "var(--muted)", padding: "6px 16px", borderRadius: 40, cursor: "pointer", fontSize: 9.5, letterSpacing: ".2em", textTransform: "uppercase", fontFamily: "'Jost', sans-serif", transition: "all .3s" }}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ columns: "3 250px", gap: 12 }}>
          {filtered.map((g, i) => (
            <div key={i} className="gal-item" onClick={() => setLb(g.src)}>
              <img src={g.src} alt={g.cat} loading="lazy" />
              <div className="gal-overlay">
                <div style={{ background: "rgba(196,96,122,0.85)", borderRadius: 40, padding: "4px 14px", fontSize: 9.5, letterSpacing: ".18em", color: "#fff", textTransform: "uppercase" }}>{g.cat}</div>
                <Icon d={Icons.Eye} size={18} stroke="rgba(255,255,255,0.7)" />
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 44 }}>
          <a href="https://instagram.com/grisnails.cdmx" target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Icon d={Icons.Instagram} size={15} /> Ver más en Instagram
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lb && (
        <div onClick={() => setLb(null)} style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(0,0,0,0.93)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, animation: "fadeIn .25s ease" }}>
          <img src={lb} alt="" style={{ maxWidth: "88vw", maxHeight: "88vh", borderRadius: 16, objectFit: "contain", animation: "scaleIn .3s ease" }} />
          <button onClick={() => setLb(null)} style={{ position: "absolute", top: 20, right: 20, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "50%", width: 40, height: 40, cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon d={Icons.X} size={16} />
          </button>
        </div>
      )}
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { name: "Valeria M.", text: "Increíble experiencia. El diseño quedó exactamente como lo imaginé. Sin duda el mejor nail studio de CDMX.", init: "V" },
  { name: "Sofía R.",   text: "Llevo 6 meses siendo clienta y nunca me decepciona. Materiales de altísima calidad y servicio impecable.", init: "S" },
  { name: "Andrea L.",  text: "Mis uñas de novia quedaron perfectas. Todo el equipo fue súper profesional. El resultado fue exactamente lo que soñé.", init: "A" },
  { name: "Isabella C.", text: "El Russian Manicure fue una revelación. Jamás había tenido una manicura tan precisa y duradera.", init: "I" },
  { name: "Camila T.",  text: "El ambiente es precioso y relajante. Cada visita es un momento de lujo y autocuidado. ¡Mis favoritas!", init: "C" },
];

function Testimonials() {
  const [ref, v] = useInView();
  const scrollRef = useRef(null);
  const [active, setActive] = useState(0);

  const scroll = dir => {
    const el = scrollRef.current;
    if (!el) return;
    const w = 336;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
    setActive(a => Math.max(0, Math.min(TESTIMONIALS.length - 1, a + dir)));
  };

  return (
    <section id="resenas" style={{ padding: "110px 48px", background: "var(--deep)", overflow: "hidden" }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", opacity: v ? 1 : 0, transition: "all .8s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="tag" style={{ marginBottom: 18 }}>✦ Reseñas</div>
          <h2 className="serif" style={{ fontSize: "clamp(2.2rem,3.5vw,3rem)", fontWeight: 300 }}>
            Lo que dicen<br /><em style={{ color: "var(--pink)" }}>nuestras clientas</em>
          </h2>
        </div>

        <div ref={scrollRef} style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none", scrollSnapType: "x mandatory" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className={`testi-card ${i === active ? "active" : ""}`} style={{ scrollSnapAlign: "start" }}>
              <div style={{ display: "flex", gap: 2, marginBottom: 18 }}>
                {Array(5).fill(0).map((_, j) => <Icon key={j} d={Icons.Star} size={13} fill="var(--pink)" stroke="var(--pink)" />)}
              </div>
              <p className="serif" style={{ fontSize: 15.5, fontStyle: "italic", color: "rgba(240,220,225,0.8)", lineHeight: 1.75, marginBottom: 22, fontWeight: 300 }}>
                "{t.text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,var(--rose),var(--pink))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 500, color: "#fff" }}>{t.init}</div>
                <div>
                  <div style={{ fontSize: 13, color: "var(--light)", fontWeight: 400 }}>{t.name}</div>
                  <div style={{ fontSize: 9.5, color: "var(--pink)", letterSpacing: ".12em" }}>Clienta verificada ✦</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 28 }}>
          {[[-1, Icons.ChevronL], [1, Icons.ChevronR]].map(([d, ic]) => (
            <button key={d} onClick={() => scroll(d)} style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--card)", border: "1px solid var(--border2)", color: "var(--soft)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--pink)"; e.currentTarget.style.color = "var(--pink)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.color = "var(--soft)"; }}>
              <Icon d={ic} size={16} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA({ onBook }) {
  const [ref, v] = useInView();
  return (
    <section style={{ padding: "120px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${NAIL_IMGS[0].src})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(.18) blur(3px)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(8,6,7,.9),rgba(168,72,96,.25))" }} />
      <div ref={ref} style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 640, margin: "0 auto", opacity: v ? 1 : 0, transform: v ? "none" : "translateY(28px)", transition: "all 1s cubic-bezier(.22,1,.36,1)" }}>
        <div className="tag" style={{ marginBottom: 28 }}>✦ Agenda tu Cita</div>
        <h2 className="serif" style={{ fontSize: "clamp(2.8rem,5.5vw,4.5rem)", fontWeight: 300, lineHeight: 1.08, marginBottom: 20 }}>
          Tus uñas<br /><em className="shimmer">merecen lujo</em>
        </h2>
        <p style={{ fontSize: 14, color: "rgba(240,220,225,0.6)", marginBottom: 44, lineHeight: 1.85, fontWeight: 300 }}>
          Reserva tu lugar y déjanos crear el diseño perfecto. Materiales premium, resultados extraordinarios.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onBook} className="btn btn-pink" style={{ padding: "15px 36px" }}>
            <Icon d={Icons.Phone} size={15} /> Agendar por WhatsApp
          </button>
          <button onClick={() => document.getElementById("galeria")?.scrollIntoView({ behavior: "smooth" })} className="btn btn-ghost" style={{ padding: "15px 36px" }}>
            Ver Galería
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact({ onBook }) {
  const [ref, v] = useInView();
  const HOURS = [["Lunes","11:00 – 18:00"],["Martes","11:00 – 18:00"],["Miércoles","Cerrado"],["Jueves","11:00 – 18:00"],["Viernes","11:00 – 18:00"],["Sábado","11:00 – 18:00"],["Domingo","Cerrado"]];

  return (
    <section id="contacto" style={{ padding: "110px 48px", background: "var(--deep)" }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", opacity: v ? 1 : 0, transition: "all .8s ease", transform: v ? "none" : "translateY(20px)" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="tag" style={{ marginBottom: 18 }}>✦ Contacto</div>
          <h2 className="serif" style={{ fontSize: "clamp(2.2rem,3.5vw,3rem)", fontWeight: 300 }}>
            Visítanos o<br /><em style={{ color: "var(--pink)" }}>escríbenos</em>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }} className="contact-grid">
          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { icon: Icons.MapPin, label: "Dirección", val: "Opichen & Sacalum 178,\nCiudad de México 14240" },
              { icon: Icons.Phone,  label: "WhatsApp",  val: "+52 55 1234 5678" },
              { icon: Icons.Instagram, label: "Instagram", val: "@grisnails.cdmx" },
            ].map(({ icon, label, val }) => (
              <div key={label} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 22px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(196,96,122,0.1)", border: "1px solid rgba(196,96,122,0.18)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pink)", flexShrink: 0 }}>
                  <Icon d={icon} size={17} />
                </div>
                <div>
                  <div style={{ fontSize: 9.5, letterSpacing: ".22em", color: "var(--pink)", textTransform: "uppercase", marginBottom: 5 }}>{label}</div>
                  <div style={{ fontSize: 13.5, color: "var(--soft)", lineHeight: 1.65, fontWeight: 300, whiteSpace: "pre-line" }}>{val}</div>
                </div>
              </div>
            ))}
            <button onClick={onBook} className="btn btn-pink" style={{ alignSelf: "flex-start", marginTop: 4 }}>
              <Icon d={Icons.Sparkle} size={14} /> Agendar Cita
            </button>
          </div>

          {/* Hours */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20, padding: "32px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(196,96,122,0.1)", border: "1px solid rgba(196,96,122,0.18)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pink)" }}>
                <Icon d={Icons.Clock} size={16} />
              </div>
              <h3 className="serif" style={{ fontSize: 20, fontStyle: "italic", fontWeight: 400 }}>Horarios</h3>
            </div>
            {HOURS.map(([d, h]) => (
              <div key={d} className="hours-row">
                <span style={{ fontSize: 13, color: "var(--soft)", fontWeight: 300 }}>{d}</span>
                <span style={{ fontSize: 13, color: h === "Cerrado" ? "var(--muted)" : "var(--pink)", fontWeight: h === "Cerrado" ? 300 : 400 }}>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){ .contact-grid{ grid-template-columns:1fr !important; } }`}</style>
    </section>
  );
}

// ─── Instagram Feed ───────────────────────────────────────────────────────────
function InstagramFeed() {
  const [ref, v] = useInView();
  return (
    <section style={{ padding: "80px 48px" }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", opacity: v ? 1 : 0, transition: "all .8s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div className="tag" style={{ marginBottom: 14 }}>✦ Instagram</div>
          <h2 className="serif" style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 300 }}>
            <em style={{ color: "var(--pink)" }}>@grisnails.cdmx</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }} className="ig-grid">
          {NAIL_IMGS.slice(0, 8).map((g, i) => (
            <a key={i} href="https://instagram.com/grisnails.cdmx" target="_blank" rel="noreferrer"
              style={{ aspectRatio: "1", borderRadius: 10, overflow: "hidden", display: "block" }}>
              <img src={g.src} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "all .4s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.filter = "brightness(.7)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.filter = ""; }} />
            </a>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <a href="https://instagram.com/grisnails.cdmx" target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Icon d={Icons.Instagram} size={15} /> Síguenos en Instagram
          </a>
        </div>
      </div>
      <style>{`@media(max-width:600px){ .ig-grid{ grid-template-columns:repeat(2,1fr) !important; } }`}</style>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ onBook }) {
  return (
    <footer style={{ background: "#050304", borderTop: "1px solid var(--border)", padding: "56px 48px 28px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 44 }} className="footer-grid">
          <div>
            <div className="serif" style={{ fontSize: 24, fontWeight: 400, marginBottom: 10 }}>Gris <em style={{ color: "var(--pink)" }}>Nails</em></div>
            <div style={{ fontSize: 7.5, letterSpacing: ".45em", color: "var(--muted)", textTransform: "uppercase", marginBottom: 16 }}>Studio · CDMX</div>
            <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.8, maxWidth: 240, fontWeight: 300 }}>Luxury nail studio en CDMX. Arte, precisión y elegancia en cada detalle.</p>
            <div style={{ marginTop: 20, fontSize: 12, color: "var(--muted)", lineHeight: 1.7, fontWeight: 300 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "flex-start", marginBottom: 6 }}>
                <Icon d={Icons.MapPin} size={13} stroke="var(--pink)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Opichen & Sacalum 178,<br />CDMX 14240</span>
              </div>
            </div>
          </div>
          {[
            { title: "Servicios", items: ["Uñas Acrílicas", "Gel Semipermanente", "Manicura", "Pedicura", "Laminado de Ceja"] },
            { title: "Studio",   items: ["Nosotras", "Galería", "Reseñas", "FAQ"] },
            { title: "Contacto", items: ["+52 55 1234 5678", "@grisnails.cdmx", "Nápoles, CDMX", "Lun–Sáb 11–18h"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 9.5, letterSpacing: ".28em", color: "var(--pink)", textTransform: "uppercase", marginBottom: 18, fontFamily: "'Jost', sans-serif" }}>{col.title}</div>
              {col.items.map(item => (
                <div key={item} style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 9, cursor: "pointer", transition: "color .25s", fontWeight: 300 }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--light)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 300 }}>© 2025 Gris Nails Studio · Todos los derechos reservados</div>
          <div style={{ display: "flex", gap: 18 }}>
            {["Instagram", "TikTok", "WhatsApp"].map(s => (
              <a key={s} href="#" style={{ fontSize: 11, color: "var(--muted)", textDecoration: "none", letterSpacing: ".1em", transition: "color .25s", fontWeight: 300 }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--pink)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){ .footer-grid{ grid-template-columns:1fr 1fr !important; } }
        @media(max-width:480px){ .footer-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </footer>
  );
}

// ─── WhatsApp FAB ─────────────────────────────────────────────────────────────
function WAB() {
  return (
    <a href={WA()} target="_blank" rel="noreferrer"
      style={{ position: "fixed", bottom: 26, right: 26, zIndex: 300, width: 50, height: 50, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", transition: "all .3s", textDecoration: "none", animation: "float 3.5s ease-in-out infinite" }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
      onMouseLeave={e => e.currentTarget.style.transform = ""}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function GrisNails() {
  const [bookOpen, setBookOpen] = useState(false);
  const [svcOpen,  setSvcOpen]  = useState(false);
  const [selSvc,   setSelSvc]   = useState(null);

  const openService = s => { setSelSvc(s); setSvcOpen(true); };

  return (
    <>
      <Navbar onBook={() => setBookOpen(true)} />
      <Hero   onBook={() => setBookOpen(true)} />
      <Marquee />
      <About  onBook={() => setBookOpen(true)} />
      <Services onService={openService} />
      <Gallery />
      <Testimonials />
      <InstagramFeed />
      <CTA    onBook={() => setBookOpen(true)} />
      <Contact onBook={() => setBookOpen(true)} />
      <Footer onBook={() => setBookOpen(true)} />
      <WAB />

      <BookingModal open={bookOpen} onClose={() => setBookOpen(false)} />
      <ServiceModal svc={selSvc} open={svcOpen} onClose={() => setSvcOpen(false)} onBook={() => setBookOpen(true)} />
    </>
  );
}
