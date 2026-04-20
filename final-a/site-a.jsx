// Direction A, "Quiet Room"
// Editorial minimal. Off-white page, warm ink, one clay accent.
// EB Garamond (display) + Work Sans (body).

const A = {
  page: 'oklch(97% 0.008 75)',
  paper: 'oklch(98.5% 0.005 80)',
  ink: 'oklch(22% 0.012 55)',
  inkSoft: 'oklch(42% 0.012 55)',
  inkFaint: 'oklch(62% 0.015 60)',
  line: 'oklch(88% 0.012 70)',
  accent: 'oklch(58% 0.08 40)', // dusty clay
  accentInk: 'oklch(30% 0.05 40)',
  serif: "'EB Garamond', 'Iowan Old Style', Georgia, serif",
  sans: "'Work Sans', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
};

function SiteA() {
  const [open, setOpen] = React.useState(null);
  const openBooking = () => window.open(CONTENT.bookingUrl, '_blank', 'noopener,noreferrer');
  return (
    <div style={{
      background: A.page, color: A.ink,
      fontFamily: A.sans, fontWeight: 400, fontSize: 16, lineHeight: 1.55,
      minHeight: '100vh',
    }}>
      <style>{`
        .a-eyebrow { font-family: ${A.mono}; font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase; color: ${A.inkFaint}; }
        .a-rule { height: 1px; background: ${A.line}; border: 0; margin: 0; }
        .a-link { color: ${A.ink}; text-decoration: none; border-bottom: 1px solid ${A.line}; padding-bottom: 2px; transition: border-color .2s; }
        .a-link:hover { border-color: ${A.accent}; }
        .a-btn {
          display: inline-flex; align-items: center; gap: 10px;
          background: ${A.ink}; color: ${A.page};
          padding: 14px 22px; border-radius: 0; border: 0;
          font: 500 13px/1 ${A.sans}; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; transition: background .2s;
        }
        .a-btn:hover { background: ${A.accentInk}; }
        .a-btn.ghost { background: transparent; color: ${A.ink}; border: 1px solid ${A.ink}; }
        .a-btn.ghost:hover { background: ${A.ink}; color: ${A.page}; }

        .a-nav {
          position: sticky; top: 0; z-index: 20;
          background: ${A.page}e8; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid ${A.line};
        }
        .a-nav-inner {
          max-width: 1280px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 48px;
        }
        .a-brand { font-family: ${A.serif}; font-size: 22px; font-style: italic; font-weight: 400; letter-spacing: -0.01em; }
        .a-navlinks { display: flex; gap: 36px; font-size: 13.5px; color: ${A.inkSoft}; }
        .a-navlinks a { color: inherit; text-decoration: none; transition: color .2s; cursor: pointer; }
        .a-navlinks a:hover { color: ${A.ink}; }

        @media (max-width: 820px) {
          .a-nav-inner { padding: 14px 20px; }
          .a-navlinks { display: none; }
        }
      `}</style>

      <NavA onBook={openBooking} />
      <HeroA onBook={openBooking} />
      <PrinciplesA />
      <AboutA />
      <ArcA />
      <OfferingsA onBook={openBooking} />
      <TrustA />
      <TestimonialsA />
      <FaqA open={open} setOpen={setOpen} />
      <FooterA onBook={openBooking} />
    </div>
  );
}

function NavA({ onBook }) {
  const scroll = (id) => () => {
    const el = document.querySelector(`#site-a [data-sec="${id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div className="a-nav">
      <div className="a-nav-inner">
        <div className="a-brand">Justina Lydia</div>
        <div className="a-navlinks">
          <a onClick={scroll('about')}>About</a>
          <a onClick={scroll('arc')}>The session</a>
          <a onClick={scroll('offerings')}>Offerings</a>
          <a onClick={scroll('faq')}>FAQ</a>
        </div>
        <button className="a-btn ghost" onClick={onBook} style={{ padding: '10px 16px', fontSize: 11.5 }}>
          Book consult
        </button>
      </div>
    </div>
  );
}

function HeroA({ onBook }) {
  return (
    <section style={{ maxWidth: 1280, margin: '0 auto', padding: '96px 48px 120px', position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 80, alignItems: 'end' }}>
        <div>
          <div className="a-eyebrow" style={{ marginBottom: 40 }}>Cuddle therapy · San Francisco, CA</div>
          <h1 style={{
            fontFamily: A.serif, fontWeight: 400,
            fontSize: 'clamp(44px, 6.2vw, 88px)', lineHeight: 1.02,
            letterSpacing: '-0.02em', margin: 0, color: A.ink,
          }}>
            A quiet hour<br/>
            to be held, <span style={{ fontStyle: 'italic', color: A.accentInk }}>without<br/>having to perform</span> anything.
          </h1>
          <p style={{
            marginTop: 40, maxWidth: 460, fontSize: 17.5, lineHeight: 1.6,
            color: A.inkSoft, fontWeight: 300,
          }}>
            Platonic, trauma-informed, fully-clothed touch therapy for people whose nervous systems have been on high alert for too long.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 44, alignItems: 'center' }}>
            <button className="a-btn" onClick={onBook}>Book a 15-min intro call</button>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <Photo src={PHOTOS.portrait} ratio="4 / 5" position="center 20%" label="Justina Lydia" />
        </div>
      </div>
    </section>
  );
}

function PrinciplesA() {
  const items = [
    { img: window.__resources.moodPlatonic, t: 'Platonic', d: 'Fully clothed. No nudity, no sexual touch, no romantic element, ever. This is professional therapeutic touch.' },
    { img: window.__resources.moodConsent, t: 'Consent-led', d: 'Every moment is opt-in. You can stop or adjust at any time.' },
    { img: window.__resources.moodHonest, t: 'Honest', d: 'If you\'re partnered, your partner needs to know. I won\'t be part of something kept secret.' },
    { img: window.__resources.moodSober, t: 'Sober', d: 'No substances before or during a session. Clear consent asks for a clear head.' },
  ];
  return (
    <section style={{ background: A.paper, borderTop: `1px solid ${A.line}`, borderBottom: `1px solid ${A.line}` }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '84px 48px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64 }}>
        <div>
          <div className="a-eyebrow">The frame</div>
          <h2 style={{ fontFamily: A.serif, fontWeight: 400, fontSize: 38, lineHeight: 1.1, margin: '10px 0 0', letterSpacing: '-0.015em' }}>
            Four commitments that make the space safe.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '36px 48px' }}>
          {items.map((it, i) => (
            <div key={i} style={{ paddingTop: 18, borderTop: `1px solid ${A.line}` }}>
              <div className="commitment-img" style={{
                width: '100%', aspectRatio: '4 / 3', borderRadius: 'var(--tw-photo-round, 2px)',
                backgroundImage: `url(${it.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                marginBottom: 18,
              }} />
              <div style={{ fontFamily: A.serif, fontSize: 22, fontStyle: 'italic', marginBottom: 10, color: A.accentInk }}>{it.t}</div>
              <div style={{ fontSize: 15, lineHeight: 1.55, color: A.inkSoft }}>{it.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutA() {
  return (
    <section data-sec="about" style={{ maxWidth: 1280, margin: '0 auto', padding: '120px 48px', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 80, alignItems: 'start' }}>
      <div style={{ position: 'sticky', top: 100 }}>
        <Photo src={PHOTOS.yellow} ratio="3 / 4" position="center 30%" label="Justina, candid" />
        <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Photo src={PHOTOS.hands} ratio="1 / 1" position="center 40%" />
          <Photo src={PHOTOS.close} ratio="1 / 1" position="center 40%" />
        </div>
      </div>
      <div>
        <div className="a-eyebrow">About</div>
        <h2 style={{ fontFamily: A.serif, fontWeight: 400, fontSize: 52, lineHeight: 1.05, letterSpacing: '-0.02em', margin: '10px 0 32px' }}>
          Hi, I'm Justina.
        </h2>
        {CONTENT.about.map((p, i) => (
          <p key={i} style={{ fontSize: 18, lineHeight: 1.65, color: A.inkSoft, margin: '0 0 22px', maxWidth: 540 }}>{p}</p>
        ))}
        <div style={{ marginTop: 40, padding: '24px 0', borderTop: `1px solid ${A.line}`, borderBottom: `1px solid ${A.line}`, display: 'flex', gap: 48 }}>
          <div>
            <div className="a-eyebrow">Training</div>
            <div style={{ fontFamily: A.serif, fontSize: 20, marginTop: 4 }}>Cuddlist Certified</div>
          </div>
          <div>
            <div className="a-eyebrow">Approach</div>
            <div style={{ fontFamily: A.serif, fontSize: 20, marginTop: 4 }}>Trauma-informed</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArcA() {
  return (
    <section data-sec="arc" style={{ background: A.ink, color: A.page }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '120px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'end', marginBottom: 64 }}>
          <div>
            <div className="a-eyebrow" style={{ color: 'oklch(72% 0.02 70)' }}>The session</div>
            <h2 style={{ fontFamily: A.serif, fontWeight: 400, fontSize: 52, lineHeight: 1.05, letterSpacing: '-0.02em', margin: '10px 0 0' }}>
              Four slow movements.
            </h2>
          </div>
          <p style={{ fontSize: 17.5, lineHeight: 1.6, color: 'oklch(80% 0.015 70)', maxWidth: 520, margin: 0 }}>
            Every session follows the same quiet shape, a frame that lets you stop managing and start arriving.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: `1px solid oklch(32% 0.015 55)`, marginTop: 24 }}>
          {CONTENT.arc.map((s, i) => (
            <div key={i} style={{
              padding: '36px 28px 36px 0',
              borderRight: i < 3 ? `1px solid oklch(32% 0.015 55)` : 'none',
              paddingLeft: i === 0 ? 0 : 28,
            }}>
              <div style={{ fontFamily: A.mono, fontSize: 12, color: 'oklch(68% 0.04 40)', marginBottom: 24, letterSpacing: '0.1em' }}>{s.n}</div>
              <div style={{ fontFamily: A.serif, fontStyle: 'italic', fontSize: 26, marginBottom: 14, letterSpacing: '-0.01em' }}>{s.t}</div>
              <div style={{ fontSize: 14.5, lineHeight: 1.6, color: 'oklch(78% 0.015 70)' }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfferingsA({ onBook }) {
  return (
    <section data-sec="offerings" style={{ maxWidth: 1280, margin: '0 auto', padding: '120px 48px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: `1px solid ${A.line}` }}>
        {CONTENT.offerings.map((o, i) => (
          <div key={i} style={{
            padding: '36px 28px 36px 0',
            borderBottom: `1px solid ${A.line}`,
            borderRight: i < 2 ? `1px solid ${A.line}` : 'none',
            paddingLeft: i === 0 ? 0 : 28,
            display: 'flex', flexDirection: 'column', gap: 18, minHeight: 320,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div className="a-eyebrow">{o.len}</div>
              <div style={{ fontFamily: A.serif, fontSize: 28, color: A.accentInk }}>{o.price}</div>
            </div>
            <div style={{ fontFamily: A.serif, fontSize: 30, lineHeight: 1.1, letterSpacing: '-0.01em' }}>{o.name}</div>
            <div style={{ fontSize: 15, lineHeight: 1.55, color: A.inkSoft, flexGrow: 1 }}>{o.note}</div>
            <button className="a-btn ghost" onClick={onBook} style={{ alignSelf: 'flex-start' }}>Inquire</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrustA() {
  return (
    <section style={{ background: A.paper, borderTop: `1px solid ${A.line}`, borderBottom: `1px solid ${A.line}` }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '96px 48px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
        {CONTENT.trust.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: A.accent, color: A.page,
              display: 'grid', placeItems: 'center',
              fontFamily: A.serif, fontSize: 16, fontStyle: 'italic', flexShrink: 0,
            }}>{i + 1}</div>
            <div>
              <div style={{ fontFamily: A.serif, fontSize: 22, marginBottom: 8, letterSpacing: '-0.01em' }}>{t.h}</div>
              <div style={{ fontSize: 14.5, lineHeight: 1.55, color: A.inkSoft }}>{t.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsA() {
  const [i, setI] = React.useState(0);
  const t = CONTENT.testimonials[i];
  return (
    <section style={{ maxWidth: 960, margin: '0 auto', padding: '120px 48px', textAlign: 'center' }}>
      <div className="a-eyebrow" style={{ marginBottom: 36 }}>From clients</div>
      <blockquote style={{
        fontFamily: A.serif, fontStyle: 'italic', fontWeight: 400,
        fontSize: 'clamp(28px, 3.4vw, 40px)', lineHeight: 1.25, letterSpacing: '-0.01em',
        margin: 0, color: A.ink,
      }}>
        &ldquo;{t.q}&rdquo;
      </blockquote>
      <div style={{ marginTop: 28, fontSize: 13.5, color: A.inkFaint, fontFamily: A.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
       , {t.by}
      </div>
      <div style={{ marginTop: 40, display: 'flex', gap: 10, justifyContent: 'center' }}>
        {CONTENT.testimonials.map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} style={{
            width: 24, height: 3, border: 0, padding: 0, cursor: 'pointer',
            background: k === i ? A.ink : A.line, transition: 'background .2s',
          }}/>
        ))}
      </div>
    </section>
  );
}

function FaqA({ open, setOpen }) {
  return (
    <section data-sec="faq" style={{ borderTop: `1px solid ${A.line}` }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '120px 48px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 72 }}>
        <div>
          <div className="a-eyebrow">FAQ</div>
          <h2 style={{ fontFamily: A.serif, fontWeight: 400, fontSize: 46, lineHeight: 1.05, letterSpacing: '-0.02em', margin: '10px 0 0' }}>
            The things most people want to ask.
          </h2>
        </div>
        <div>
          {CONTENT.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderTop: i === 0 ? `1px solid ${A.line}` : 'none', borderBottom: `1px solid ${A.line}` }}>
                <button onClick={() => setOpen(isOpen ? null : i)} style={{
                  width: '100%', background: 'transparent', border: 0, cursor: 'pointer',
                  padding: '22px 0', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20,
                  fontFamily: A.serif, fontSize: 22, color: A.ink, letterSpacing: '-0.005em',
                }}>
                  <span>{f.q}</span>
                  <span style={{
                    fontFamily: A.mono, fontSize: 12, color: A.inkFaint,
                    transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform .2s',
                  }}>+</span>
                </button>
                <div style={{
                  maxHeight: isOpen ? 400 : 0, overflow: 'hidden', transition: 'max-height .35s ease, padding .25s',
                  paddingBottom: isOpen ? 24 : 0,
                }}>
                  <div style={{ fontSize: 16, lineHeight: 1.65, color: A.inkSoft, maxWidth: 640 }}>{f.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FooterA({ onBook }) {
  return (
    <footer style={{ background: A.ink, color: A.page, padding: '96px 48px 48px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, paddingBottom: 64, borderBottom: '1px solid #3a302a' }}>
          <div style={{ flex: '2 1 420px', minWidth: 280 }}>
            <div style={{ fontFamily: A.serif, fontStyle: 'italic', fontSize: 52, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              Start with a<br/>fifteen-minute call.
            </div>
            <div style={{ marginTop: 28, color: '#c4b8a8', fontSize: 16, maxWidth: 420, lineHeight: 1.6 }}>
              We'll talk through what you're looking for, answer your questions, and see if it's a good fit.
            </div>
            <button className="a-btn" onClick={onBook} style={{ marginTop: 28, background: A.page, color: A.ink }}>
              Book consult →
            </button>
          </div>
          <div style={{ flex: '1 1 200px', minWidth: 180 }}>
            <div className="a-eyebrow" style={{ color: '#b2a595' }}>Contact</div>
            <div style={{ marginTop: 14, fontFamily: A.serif, fontSize: 18, lineHeight: 1.7 }}>
              {CONTENT.contact.email}<br/>
              {CONTENT.contact.location}<br/>
              {CONTENT.contact.hours}
            </div>
          </div>
          <div style={{ flex: '1 1 200px', minWidth: 180 }}>
            <div className="a-eyebrow" style={{ color: '#b2a595' }}>Elsewhere</div>
            <div style={{ marginTop: 14, fontFamily: A.serif, fontSize: 18, lineHeight: 1.8 }}>
              <div>Cuddlist directory</div>
            </div>
          </div>
        </div>
        <div style={{ paddingTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', fontSize: 12, color: '#9c8f7f', fontFamily: A.mono, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <div>© 2026 Justina Lydia · Cuddle Therapy</div>
          <div>Rest is a practice.</div>
        </div>
      </div>
    </footer>
  );
}

function ConsultModalA({ onClose }) {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({ name: '', email: '', when: '', partnered: '', agree: false });
  const submit = () => setStep(2);

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'oklch(15% 0.01 50 / 0.55)', backdropFilter: 'blur(4px)',
      display: 'grid', placeItems: 'center', padding: 20,
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: A.page, width: 'min(560px, 100%)', padding: 40,
        border: `1px solid ${A.line}`, position: 'relative',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 14, right: 14, background: 'transparent', border: 0,
          fontSize: 20, cursor: 'pointer', color: A.inkSoft,
        }}>×</button>
        <div className="a-eyebrow" style={{ color: A.accentInk }}>15-min consult · free</div>

        {step === 0 && (
          <>
            <h3 style={{ fontFamily: A.serif, fontSize: 34, lineHeight: 1.1, letterSpacing: '-0.02em', margin: '8px 0 24px' }}>
              Tell me a little about you.
            </h3>
            <div style={{ display: 'grid', gap: 14 }}>
              <LabeledA label="Your name">
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputA} placeholder="First name is fine" />
              </LabeledA>
              <LabeledA label="Email">
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputA} placeholder="you@example.com" />
              </LabeledA>
              <LabeledA label="A time that works">
                <input value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value })}
                  style={inputA} placeholder="e.g. Tuesday afternoons" />
              </LabeledA>
            </div>
            <button className="a-btn" onClick={() => setStep(1)}
              disabled={!form.name || !form.email}
              style={{ marginTop: 24, opacity: (!form.name || !form.email) ? 0.35 : 1 }}>
              Continue →
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <h3 style={{ fontFamily: A.serif, fontSize: 32, lineHeight: 1.1, letterSpacing: '-0.02em', margin: '8px 0 18px' }}>
              A couple of gentle ground rules.
            </h3>
            <p style={{ color: A.inkSoft, fontSize: 15, lineHeight: 1.6, marginBottom: 18 }}>
              Just so we're on the same page before we talk:
            </p>
            <div style={{ display: 'grid', gap: 10, fontSize: 14.5, lineHeight: 1.55, color: A.inkSoft, background: A.paper, padding: 18, border: `1px solid ${A.line}` }}>
              <div>· Sessions are fully platonic and fully clothed.</div>
              <div>· If you're partnered, your partner needs to know you're coming.</div>
              <div>· No substances before or during a session.</div>
              <div>· You can stop or adjust anything at any time.</div>
            </div>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 18, fontSize: 14, color: A.ink, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} style={{ marginTop: 3 }} />
              I've read and understand the four commitments above.
            </label>
            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              <button className="a-btn ghost" onClick={() => setStep(0)}>← Back</button>
              <button className="a-btn" onClick={submit} disabled={!form.agree} style={{ opacity: form.agree ? 1 : 0.35 }}>
                Request consult
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3 style={{ fontFamily: A.serif, fontSize: 34, lineHeight: 1.1, letterSpacing: '-0.02em', margin: '8px 0 20px' }}>
              Thank you, {form.name || 'friend'}.
            </h3>
            <p style={{ color: A.inkSoft, fontSize: 16, lineHeight: 1.65, margin: 0 }}>
              I'll reach out within one business day to find a time that works. In the meantime, take a slow breath, drop your shoulders, and let this be one less thing to manage.
            </p>
            <button className="a-btn" onClick={onClose} style={{ marginTop: 28 }}>Close</button>
          </>
        )}
      </div>
    </div>
  );
}

function LabeledA({ label, children, style }) {
  return (
    <label style={{ display: 'block', ...style }}>
      <div className="a-eyebrow" style={{ marginBottom: 6 }}>{label}</div>
      {children}
    </label>
  );
}
const inputA = {
  width: '100%', padding: '11px 12px', border: `1px solid ${A.line}`,
  background: A.paper, font: `15px/1.4 'Work Sans', system-ui`, color: A.ink, outline: 'none',
  borderRadius: 0,
};

Object.assign(window, { SiteA });
