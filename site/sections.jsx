// NUOS Care — Page sections
const { useState: useStateS, useEffect: useEffectS } = React;

function Header({ onCTA }) {
  const [scrolled, setScrolled] = useStateS(false);
  useEffectS(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    ['How it works', '#how'],
    ['Why NUOS', '#why'],
    ['Caregivers', '#caregivers'],
    ['Pricing', '#pricing'],
    ['FAQ', '#faq'],
  ];
  return (
    <header className="site-header" style={{ boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.04)' : 'none' }}>
      <div className="inner">
        <a href="#top" className="brand">
          <img src="../assets/logo-nuos-2026.png" alt="NUOS" className="brand-mark" />
          <span className="brand-name">NUOS</span>
        </a>
        <nav>
          {links.map(([label, href]) => (<a key={label} href={href}>{label}</a>))}
        </nav>
        <button className="btn btn-primary" style={{ padding: '10px 22px', fontSize: 14 }} onClick={onCTA}>
          Join the waitlist
        </button>
      </div>
    </header>
  );
}

function Hero({ onCTA }) {
  return (
    <section className="hero" id="top">
      <span className="hero-blob b1" aria-hidden="true"></span>
      <span className="hero-blob b2" aria-hidden="true"></span>
      <div className="container hero-grid">
        <div>
          <Reveal delay={1}>
            <h1>
              Peace of mind, <em>delivered</em> <span className="h-grad serif">to your doorstep.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="lead">
              The only platform that stays with your family — from the moment you meet your caregiver to every day they show up.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={onCTA}>Join the waitlist →</button>
              <a href="#how" className="btn btn-ghost">See how it works</a>
            </div>
          </Reveal>
          <Reveal delay={4}>
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-icon" style={{ color: '#3A7FB5' }}><Icon.Shield /></span>
                Background-checked
              </div>
              <div className="trust-item">
                <span className="trust-icon" style={{ color: '#A78BFA' }}><Icon.Sparkle /></span>
                AI-matched in 48h
              </div>
              <div className="trust-item">
                <span className="trust-icon" style={{ color: '#E76A8B' }}><Icon.Heart /></span>
                Loved by parents
              </div>
            </div>
          </Reveal>
        </div>

        {/* Phone */}
        <Reveal delay={2}>
          <div className="phone-stage">
            <div className="phone">
              <div className="notch"></div>
              <div className="phone-screen">
                <PhoneAppPreview />
              </div>
            </div>

            <div className="float-card" style={{ top: 60, left: -40 }}>
              <div className="ico" style={{ background: '#E8F5EF', color: '#1f7a4d' }}><Icon.Verified /></div>
              <div>
                <div className="label">Background check</div>
                <div className="value">Cleared ✓</div>
              </div>
            </div>

            <div className="float-card" style={{ bottom: 90, right: -56, animationDelay: '1.2s' }}>
              <div className="ico" style={{ background: '#FCE4EC', color: '#E76A8B' }}><Icon.Heart /></div>
              <div>
                <div className="label">3 perfect matches</div>
                <div className="value">in 47 hours</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PhoneAppPreview() {
  const caregivers = [
    { name: 'Sari Dewi R.', img: '../assets/caregiver-2.png', rating: 4.9, reviews: 38, exp: '5 yrs exp.', skills: ['Infant Care', 'Cooking', 'English'], rate: 'Rp 4,500,000', loc: 'South Jakarta', match: 97 },
    { name: 'Rina Kusuma W.', img: '../assets/caregiver-3.png', rating: 4.8, reviews: 24, exp: '3 yrs exp.', skills: ['Infant Care', 'Early Education'], rate: 'Rp 3,800,000', loc: 'South Tangerang', match: 91 },
    { name: 'Dewi Anggraini', img: '../assets/caregiver-1.png', rating: 4.7, reviews: 19, exp: '4 yrs exp.', skills: ['First Aid', 'English'], rate: 'Rp 4,000,000', loc: 'Depok', match: 85 },
  ];
  return (
    <div style={{ padding: '38px 12px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <img src="../assets/logo-nuos-2026.png" alt="NUOS" style={{ width: 22, height: 22, borderRadius: '50%' }} />
        <div style={{ flex: 1, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5BA3D9' }}>NUOS Care</div>
      </div>
      <div style={{ fontFamily: "'Libre Caslon Text',serif", fontSize: 16, fontWeight: 700, color: '#2A2A33', lineHeight: 1.25 }}>Your Top 3 Matches</div>
      <div style={{ fontSize: 10, color: '#888', marginBottom: 10 }}>Matched from 847 verified profiles</div>

      {caregivers.map((c, i) => (
        <div key={i} style={{
          borderRadius: 14, overflow: 'hidden', marginBottom: 8,
          boxShadow: i === 0 ? '0 4px 16px rgba(91,163,217,0.22), 0 0 0 1.5px #B9D8F2' : '0 2px 10px rgba(0,0,0,0.07)',
          background: 'white',
        }}>
          <div style={{ position: 'relative', height: 92 }}>
            <img src={c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(30,40,60,0.78) 0%, transparent 60%)' }} />
            <div style={{ position: 'absolute', top: 6, left: 6, background: '#5BA3D9', borderRadius: 999, padding: '2px 7px', display: 'flex', alignItems: 'center', gap: 3 }}>
              <Icon.Verified style={{ width: 8, height: 8, color: 'white' }} />
              <span style={{ fontSize: 8, fontWeight: 700, color: 'white' }}>Verified</span>
            </div>
            <div style={{ position: 'absolute', top: 4, right: 4, width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', display: 'grid', placeItems: 'center', color: 'white', fontSize: 9, fontWeight: 800, border: '1.5px solid rgba(255,255,255,0.6)' }}>
              {c.match}%
            </div>
            <div style={{ position: 'absolute', bottom: 6, left: 8, right: 8 }}>
              <div style={{ fontFamily: "'Libre Caslon Text',serif", fontSize: 12, fontWeight: 700, color: 'white', lineHeight: 1.1 }}>{c.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <span style={{ color: '#F59E0B', fontSize: 8 }}>★★★★★</span>
                <span style={{ fontSize: 8.5, fontWeight: 600, color: 'white' }}>{c.rating}</span>
                <span style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.7)' }}>· {c.exp}</span>
              </div>
            </div>
          </div>
          <div style={{ padding: '7px 9px 8px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginBottom: 6 }}>
              {c.skills.map(s => (
                <span key={s} style={{ fontSize: 8, fontWeight: 600, background: '#EEF5FB', color: '#5BA3D9', padding: '2px 6px', borderRadius: 999 }}>{s}</span>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingTop: 5, borderTop: '1px solid #E8E8E8' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 8.5, color: '#A0A0A0' }}>{c.loc}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#2A2A33' }}>{c.rate}</div>
              </div>
              <span style={{ background: '#5BA3D9', color: 'white', fontSize: 8.5, fontWeight: 600, padding: '5px 9px', borderRadius: 999 }}>Interview</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function HowItWorks() {
  const steps = [
    { n: '01', t: 'Tell us about your family', d: 'Share your schedule, your child\'s age, and the qualities that matter most. Five minutes, no commitment.' },
    { n: '02', t: 'NUOS.AI finds your match', d: 'Our matching engine reviews 500+ vetted caregivers and surfaces the three who fit your home best.' },
    { n: '03', t: 'Meet, choose, and start', d: 'See the vetted profile and reviews, schedule an interview, sign the agreement, and welcome the right person home.' },
  ];
  return (
    <section className="section" id="how">
      <div className="container">
        <div className="section-header">
          <Reveal><span className="eyebrow"><span className="dot"></span>How it works</span></Reveal>
          <Reveal delay={1}><h2>Three steps to the right caregiver.</h2></Reveal>
          <Reveal delay={2}><p>No interviews with strangers. Just a thoughtful match.</p></Reveal>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i + 1}>
              <div className="step">
                <span className="step-number">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyNUOS() {
  const pillars = [
    {
      icon: <Icon.Shield />, t: 'Safe & Verified',
      bullets: ['Complete background check', 'Health & psychological assessment', 'Hands-on skills evaluation'],
    },
    {
      icon: <Icon.Wallet />, t: 'Transparent Pricing',
      bullets: ['Fees match skill & job scope', 'No hidden agency charges', 'On-app payment'],
    },
    {
      icon: <Icon.Sparkle />, t: 'Trained & Protected',
      bullets: ['Continuous e-learning while employed', '24/7 assistance & quality control', 'Mental wellness support & health insurance'],
    },
    {
      icon: <Icon.Brain />, t: 'Child Development Intelligence',
      bullets: ['Every milestones, captured', 'Learn and ask anything', 'Recommendation for growth'],
    },
  ];
  return (
    <section className="section" id="why" style={{ background: '#F9F9F9' }}>
      <div className="container">
        <div className="section-header">
          <Reveal><span className="eyebrow"><span className="dot"></span>Why NUOS</span></Reveal>
          <Reveal delay={1}><h2>Because little ones deserve the best care.</h2></Reveal>
          <Reveal delay={2}><p>Trained, professional caregivers — supported end-to-end so families never go it alone.</p></Reveal>
        </div>
        <div className="pillars why-4">
          {pillars.map((p, i) => (
            <Reveal key={p.t} delay={(i % 3) + 1}>
              <div className="pillar">
                <div className="pillar-icon">{p.icon}</div>
                <h3>{p.t}</h3>
                <ul className="pillar-list">
                  {p.bullets.map(b => (<li key={b}>{b}</li>))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesShowcase() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header">
          <Reveal><span className="eyebrow"><span className="dot"></span>What the app does</span></Reveal>
          <Reveal delay={1}><h2>Everything you need, at one place.</h2></Reveal>
        </div>

        {/* Row 1 */}
        <div className="feature-row">
          <Reveal>
            <div className="feature-text">
              <span className="eyebrow"><span className="dot"></span>Smart matching</span>
              <h3>Three names, not three hundred.</h3>
              <p>Tell NUOS.AI about your child once. Get a thoughtfully ranked shortlist — never an overwhelming directory.</p>
              <ul>
                <li><Icon.Check /> Matched based on preferences with compatibilty score for personality</li>
                <li><Icon.Check /> Credible and verified profile</li>
                <li><Icon.Check /> Instant interview scheduling and contract engagement</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="feature-visual">
              <div className="phone" style={{ width: 280, animation: 'floatYSlow 7s ease-in-out infinite' }}>
                <div className="notch"></div>
                <div className="phone-screen" style={{ minHeight: 480 }}>
                  <PhoneAppPreview />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2 */}
        <div className="feature-row reverse">
          <Reveal>
            <div className="feature-text">
              <span className="eyebrow"><span className="dot"></span>Live monitoring</span>
              <h3>Stay close, even when you're away.</h3>
              <p>Daily check-ins, milestone notes, and on-demand support — so you always know how the day is going.</p>
              <ul>
                <li><Icon.Check /> Daily logs from your caregiver</li>
                <li><Icon.Check /> Tap-to-talk with NUOS support 7 days a week</li>
                <li><Icon.Check /> Replacement guarantee if things aren't right</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="feature-visual">
              <MonitoringMockup />
            </div>
          </Reveal>
        </div>

        {/* Row 3 — Child Development Intelligence */}
        <div className="feature-row">
          <Reveal>
            <div className="feature-text">
              <span className="eyebrow"><span className="dot"></span>Child Development Intelligence</span>
              <h3>A living portrait of your child's growth.</h3>
              <p>Built automatically from caregiver logs and check-ins. You never have to fill it in — NUOS compiles it, then highlights what matters next.</p>
              <ul>
                <li><Icon.Check /> Growth score across physical, language, social and cognitive domains</li>
                <li><Icon.Check /> Measurements compared to WHO benchmarks for your child's exact age</li>
                <li><Icon.Check /> Interactive milestone checklist, updated by your caregiver</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="feature-visual">
              <DevelopmentMockup />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function DevelopmentMockup() {
  const measures = [
    { label: 'Weight', val: '10.4', unit: ' kg', bench: '10.2 kg', status: 'On Track', color: '#5BA3D9', barColor: '#5BA3D9', pct: 72 },
    { label: 'Height', val: '81', unit: ' cm', bench: '79 cm', status: 'Above Avg', color: '#7C3AED', barColor: '#A78BFA', pct: 88 },
    { label: 'Vocabulary', val: '10', unit: ' words', bench: '15–20', status: 'Watch', color: '#E65100', barColor: '#FF9800', pct: 44 },
  ];
  return (
    <div className="phone" style={{ width: 280, animation: 'floatYSlow 7s ease-in-out infinite' }}>
      <div className="notch"></div>
      <div className="phone-screen" style={{ minHeight: 520, padding: '38px 14px 14px', background: 'radial-gradient(ellipse at 0% 0%, #F7C6D9 0%, transparent 65%), radial-gradient(ellipse at 100% 0%, #EDE9FE 0%, transparent 55%), #fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#2A2A33' }}>Development Report</div>
          <img src="../assets/logo-nuos-2026.png" style={{ width: 24, height: 24, borderRadius: 999 }} alt="" />
        </div>

        {/* Hero card */}
        <div style={{ background: 'rgba(255,255,255,0.78)', backdropFilter: 'blur(8px)', borderRadius: 16, padding: 12, marginBottom: 12, boxShadow: '0 2px 14px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <img src="../assets/maya-photo.png" style={{ width: 44, height: 44, borderRadius: 999, objectFit: 'cover', objectPosition: 'center 20%' }} alt="" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: 18, fontWeight: 700, color: '#2A2A33', lineHeight: 1.1 }}>Maya</div>
              <div style={{ fontSize: 9.5, color: '#888', marginTop: 1 }}>Caregiver: Sari R. · Since Jan 2026</div>
            </div>
            <div style={{ background: 'linear-gradient(135deg, #5BA3D9, #A78BFA)', borderRadius: 11, padding: '6px 9px', textAlign: 'center', boxShadow: '0 3px 10px rgba(91,163,217,0.3)' }}>
              <div style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: 16, fontWeight: 700, color: '#fff', lineHeight: 1 }}>18</div>
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.85)', marginTop: 1 }}>months</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: '#888' }}>Overall Growth Score</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#5BA3D9' }}>78<span style={{ color: '#888', fontWeight: 400 }}>/100</span></span>
          </div>
          <div style={{ height: 6, background: '#F0F0F0', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '78%', background: 'linear-gradient(90deg, #5BA3D9, #A78BFA)', borderRadius: 999 }}></div>
          </div>
        </div>

        {/* AI summary */}
        <div style={{ background: 'linear-gradient(135deg, rgba(91,163,217,0.08), rgba(167,139,250,0.08))', border: '1px solid rgba(91,163,217,0.18)', borderRadius: 12, padding: '9px 11px', marginBottom: 10 }}>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: '#5BA3D9', marginBottom: 4 }}>NUOS.AI Summary</div>
          <div style={{ fontSize: 10, color: '#444', lineHeight: 1.5 }}>
            Strong cognitive growth this month. <span style={{ color: '#5BA3D9', fontWeight: 600 }}>Vocabulary is the area to watch</span> — worth noting in your next check-in.
          </div>
        </div>

        {/* Measurements */}
        <div style={{ background: '#fff', borderRadius: 12, padding: 11, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#2A2A33', marginBottom: 8 }}>Measurements vs Benchmark</div>
          {measures.map(m => (
            <div key={m.label} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                <span style={{ fontSize: 10.5, color: '#2A2A33', fontWeight: 500 }}>{m.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: '#2A2A33' }}>{m.val}<span style={{ fontSize: 9, color: '#888', fontWeight: 400 }}>{m.unit}</span></span>
                  <span style={{ fontSize: 8.5, fontWeight: 600, color: m.color, background: m.color + '18', padding: '2px 6px', borderRadius: 999 }}>{m.status}</span>
                </div>
              </div>
              <div style={{ height: 4, background: '#F0F0F0', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${m.pct}%`, background: m.barColor, borderRadius: 999 }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MonitoringMockup() {
  return (
    <div style={{ width: '100%', maxWidth: 320, background: 'white', borderRadius: 24, padding: 22, boxShadow: '0 24px 60px rgba(58,127,181,0.18)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <img src="../assets/caregiver-2.png" style={{ width: 44, height: 44, borderRadius: 999, objectFit: 'cover', objectPosition: 'top center' }} alt="" />
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#2A2A33' }}>Sari D. · Today</div>
          <div style={{ fontSize: 12, color: '#888' }}>Day 14 with Lina</div>
        </div>
      </div>
      {[
        { t: '07:30', e: 'Breakfast — finished oatmeal 🥣' },
        { t: '09:15', e: 'Park play, 45 min outdoor' },
        { t: '11:00', e: 'Painting time — sent 3 photos' },
        { t: '13:00', e: 'Nap, slept through ✓' },
      ].map((row, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderTop: i ? '1px solid #f0f0f0' : 'none' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#5BA3D9', minWidth: 36, marginTop: 2 }}>{row.t}</div>
          <div style={{ fontSize: 13, color: '#444', lineHeight: 1.45 }}>{row.e}</div>
        </div>
      ))}
      <div style={{
        marginTop: 14, padding: '10px 12px', background: '#FCE4EC',
        borderRadius: 12, fontSize: 12, color: '#7a3a55',
      }}>💌 "Lina laughed so much during painting — see attached."</div>
    </div>
  );
}

function Caregivers() {
  const list = [
    { name: 'Sari Dewi Rahayu', city: 'South Jakarta', rating: '4.9', exp: '5 years', img: '../assets/caregiver-2.png', tags: ['Infant Care', 'Cooking', 'English'] },
    { name: 'Rina Kusuma Wati', city: 'South Tangerang', rating: '4.8', exp: '3 years', img: '../assets/caregiver-3.png', tags: ['Toddlers', 'Early Education'] },
    { name: 'Dewi Anggraini', city: 'Depok', rating: '4.7', exp: '4 years', img: '../assets/caregiver-1.png', tags: ['First Aid', 'Bilingual'] },
  ];
  return (
    <section className="section caregivers-bg" id="caregivers">
      <div className="container">
        <div className="section-header">
          <Reveal><span className="eyebrow"><span className="dot"></span>Meet a few caregivers</span></Reveal>
          <Reveal delay={1}><h2>Real people. Real training. Really kind.</h2></Reveal>
          <Reveal delay={2}><p>Every caregiver on NUOS completes a 40-hour training program and an ongoing learning curriculum.</p></Reveal>
        </div>
        <div className="caregiver-grid">
          {list.map((c, i) => (
            <Reveal key={c.name} delay={i + 1}>
              <article className="caregiver-card">
                <div className="caregiver-photo"><img src={c.img} alt={c.name} /></div>
                <div className="caregiver-body">
                  <div className="caregiver-rating"><Icon.Star style={{ color: '#F59E0B' }} /> {c.rating} · {c.exp}</div>
                  <h3>{c.name}</h3>
                  <div className="caregiver-meta">{c.city} · NUOS Certified</div>
                  <div className="badge-row">
                    {c.tags.map(t => (<span key={t} className="mini-badge">{t}</span>))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      tier: 'Placement Fee', name: 'One-time',
      currency: '$', amount: '95', per: ' / caregiver',
      desc: 'You only pay when you decide to hire a caregiver through NUOS.',
      features: [
        { i: <Icon.Shield />, t: 'Background check & vetting' },
        { i: <Icon.Sparkle />, t: 'Caregiver pre-employment training' },
        { i: <Icon.Verified />, t: 'Caregiver insurance' },
        { i: <Icon.Heart />, t: 'Free replacement during contract' },
      ],
      cta: 'Join waitlist', featured: false,
    },
    {
      tier: 'Monthly Salary', name: 'Ongoing',
      currency: '$', amount: '160–320', per: ' / month',
      desc: 'Salary depends on the caregiver’s experience, skills, and your family’s needs.',
      features: [
        { i: <Icon.Wallet />, t: 'On-time monthly payouts via NUOS' },
        { i: <Icon.Clock />, t: 'Performance monitoring & monthly reports' },
        { i: <Icon.Sparkle />, t: 'Continuous caregiver e-learning' },
        { i: <Icon.Phone />, t: 'Child development intelligence' },
      ],
      cta: 'Join waitlist', featured: true,
    },
  ];
  return (
    <section className="section" id="pricing" style={{ background: '#F9F9F9' }}>
      <div className="container">
        <div className="section-header">
          <Reveal><span className="eyebrow"><span className="dot"></span>Pricing</span></Reveal>
          <Reveal delay={1}><h2>Affordable price, exceptional care.</h2></Reveal>
          <Reveal delay={2}><p>NUOS delivers the best service — sustained throughout your contract.</p></Reveal>
        </div>
        <div className="pricing-grid pricing-2">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i + 1}>
              <div className={`price-card ${t.featured ? 'featured' : ''}`}>
                <span className="price-tier">{t.tier}</span>
                <div className="price-name serif">{t.name}</div>
                <div className="price-amount">
                  <span className="currency">{t.currency}</span>{t.amount}<span className="per">{t.per}</span>
                </div>
                <p className="price-desc">{t.desc}</p>
                <ul className="price-features price-features-rich">
                  {t.features.map(f => (
                    <li key={f.t}><span className="pf-ico">{f.i}</span><span>{f.t}</span></li>
                  ))}
                </ul>
                <button
                  className={`btn ${t.featured ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' })}
                >{t.cta}</button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: 'What is NUOS?', a: 'NUOS is a family-care platform that connects parents with trained, verified caregivers — matched by NUOS.AI to your child, schedule, and home. We handle vetting, training, payments, and ongoing support so families never go it alone.' },
    { q: 'Are all caregivers on NUOS verified?', a: 'Yes. Every caregiver passes a complete background check, health and psychological screening, and a hands-on skills assessment before being listed. Only a small fraction of applicants make it through.' },
    { q: 'Where is NUOS currently available?', a: 'NUOS is currently available in the Indonesia region only. Expansion to other countries is coming soon in 2028.' },
    { q: 'What kind of training do caregivers receive?', a: 'Caregivers complete a NUOS pre-employment training program covering infant and child care, safety and first aid, communication, and household conduct — followed by continuous e-learning throughout their employment.' },
    { q: 'What if the caregiver isn\'t the right fit?', a: 'NUOS offers a free replacement during your contract if a caregiver underperforms, behaves unprofessionally, or fails to meet their responsibilities. A family advisor mediates the process from start to finish.' },
    { q: 'How does payment work?', a: 'You pay a one-time placement fee of $95 USD only when you decide to hire. Monthly salary ($160–320 USD, depending on experience and needs) is paid through NUOS so transactions stay transparent and on time.' },
    { q: 'How much does a NUOS caregiver cost?', a: 'Monthly salary ranges from $160 to $320 USD depending on the caregiver\'s experience, skills, and your family\'s requirements. The placement fee is a one-time $95 USD per caregiver.' },
    { q: 'What does NUOS do during the caregiver\'s employment?', a: 'We monitor performance, provide monthly reports, run continuous e-learning, manage on-time payroll, and step in via our family advisor whenever support is needed — from scheduling concerns to performance reviews.' },
    { q: 'How long does a NUOS caregiver typically stay?', a: 'Most NUOS placements are designed for long-term commitments — typically 12 months — with the option to extend. We pre-screen for fit and stability so you avoid the constant turnover most families experience.' },
  ];
  const [open, setOpen] = useStateS(0);
  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-header">
          <Reveal><span className="eyebrow"><span className="dot"></span>FAQ</span></Reveal>
          <Reveal delay={1}><h2>Questions, answered honestly.</h2></Reveal>
        </div>
        <Reveal>
          <div className="faq-list">
            {items.map((it, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <div className="faq-q">
                  <span>{it.q}</span>
                  <span className="faq-icon">+</span>
                </div>
                <div className="faq-a">{it.a}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Waitlist() {
  const [email, setEmail] = useStateS('');
  const [submitted, setSubmitted] = useStateS(false);
  const submit = (e) => {
    e.preventDefault();
    if (email.includes('@')) setSubmitted(true);
  };
  return (
    <section className="section waitlist-section" id="waitlist">
      <div className="container">
        <Reveal>
          <div className="waitlist-card">
            <span className="eyebrow"><span className="dot"></span>Be first to experience NUOS</span>
            <h2>Bring calm to your family's daily routine.</h2>
            <p>Join the waitlist and we'll reach out the moment NUOS goes live in your city.</p>
            {submitted ? (
              <div className="waitlist-success">
                <Icon.Check style={{ width: 22, height: 22 }} /> You're on the list. We'll be in touch soon.
              </div>
            ) : (
              <form className="waitlist-form" onSubmit={submit}>
                <input
                  type="email"
                  required
                  placeholder="parent@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">Join waitlist</button>
              </form>
            )}
            <div className="waitlist-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon.Verified /> Free to join</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon.Heart /> No spam, ever</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon.Clock /> Launching Q3 2026</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img src="../assets/logo-nuos-2026.png" alt="NUOS" style={{ width: 40, height: 40 }} />
              <span style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: 22, fontWeight: 700, color: 'white', letterSpacing: '0.06em' }}>NUOS</span>
            </div>
            <p>Nurturing, Understanding, Outstanding and Safe Care for families across Indonesia.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram"><Icon.IG /></a>
              <a href="#" aria-label="LinkedIn"><Icon.LI /></a>
              <a href="#" aria-label="TikTok"><Icon.TT /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><a href="#how">How it works</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#caregivers">For caregivers</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#">Trust & Safety</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 NUOS Care. All rights reserved.</div>
          <div>Made with <span style={{ color: '#F7C6D9' }}>♡</span> for Indonesian families.</div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Header, Hero, HowItWorks, WhyNUOS, FeaturesShowcase, Caregivers, Pricing, FAQ, Waitlist, Footer
});
