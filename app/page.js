'use client';
import { useState } from 'react';

export default function Page() {
  const [lang, setLang] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', sent: false });

  function handleSubmit(e) {
    e.preventDefault();
    setFormState(prev => ({ ...prev, sent: true }));
  }

  const t = {
    menu: lang === 'en' ? 'Menu' : 'Menú',
    about: lang === 'en' ? 'About' : 'Nosotros',
    gallery: lang === 'en' ? 'Gallery' : 'Galería',
    contact: lang === 'en' ? 'Contact' : 'Contacto',
    viewMenu: lang === 'en' ? 'View Menu' : 'Ver Menú',
    contactUs: lang === 'en' ? 'Contact Us' : 'Contáctanos',
    tagline: lang === 'en' ? 'The heart of Central America, cooked fresh daily' : 'Cocina auténtica de Central American en Allapattah, Miami',
    ourMenu: lang === 'en' ? 'Our Menu' : 'Nuestro Menú',
    ourStory: lang === 'en' ? 'Our Story' : 'Nuestra Historia',
    photoGallery: lang === 'en' ? 'Photo Gallery' : 'Galería de Fotos',
    getInTouch: lang === 'en' ? 'Get In Touch' : 'Contáctanos',
    yourName: lang === 'en' ? 'Your Name' : 'Tu Nombre',
    yourEmail: lang === 'en' ? 'Your Email' : 'Tu Email',
    yourMessage: lang === 'en' ? 'Your Message' : 'Tu Mensaje',
    send: lang === 'en' ? 'Send Message' : 'Enviar Mensaje',
    sent: lang === 'en' ? 'Message sent! We will be in touch.' : '¡Mensaje enviado! Pronto te contactaremos.',
    hours: lang === 'en' ? 'Hours' : 'Horario',
    hoursVal: lang === 'en' ? 'Mon–Sun: 11am – 10pm' : 'Lun–Dom: 11am – 10pm',
    address: lang === 'en' ? 'Address' : 'Dirección',
    addressVal: 'Allapattah, Miami, FL',
    phone: lang === 'en' ? 'Phone' : 'Teléfono',
    email: lang === 'en' ? 'Email' : 'Correo',
    rights: lang === 'en' ? 'All rights reserved' : 'Todos los derechos reservados',
    by: lang === 'en' ? 'Website by' : 'Sitio web por',
    neighborhood: lang === 'en' ? 'Allapattah • Miami, FL' : 'Allapattah • Miami, FL',
  };

  return (
    <div style={{ backgroundColor: '#faf6f0', color: '#2c1810', minHeight: '100vh' }}>

      {/* ── NAV ── */}
      <nav style={{ backgroundColor: 'rgba(61,35,20,0.92)', backdropFilter: 'blur(10px)', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, borderBottom: '1px solid rgba(128,128,128,0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <a href="/" style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1.4rem', color: '#8b4513', textDecoration: 'none', letterSpacing: '-0.01em' }}>
            El Tamarindo Cafe
          </a>
          {/* Desktop links */}
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hidden md:flex">
            {['menu','about','gallery','contact'].map(k => (
              <a key={k} href={'#'+k} style={{ color: '#2c1810', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, opacity: 0.85 }}
                 onMouseEnter={e => e.target.style.opacity=1} onMouseLeave={e => e.target.style.opacity=0.85}>
                {t[k]}
              </a>
            ))}
            <button onClick={() => setLang(lang==='en'?'es':'en')}
              style={{ background: 'none', border: '1.5px solid #8b4513', borderRadius: 4, padding: '4px 12px', color: '#8b4513', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.05em' }}>
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#2c1810' }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                        : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ backgroundColor: '#f5ede0', borderTop: '1px solid rgba(128,128,128,0.15)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['menu','about','gallery','contact'].map(k => (
              <a key={k} href={'#'+k} onClick={() => setMenuOpen(false)}
                 style={{ color: '#2c1810', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>
                {t[k]}
              </a>
            ))}
            <button onClick={() => { setLang(lang==='en'?'es':'en'); setMenuOpen(false); }}
              style={{ background: 'none', border: '1.5px solid #8b4513', borderRadius: 4, padding: '6px 16px', color: '#8b4513', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', alignSelf: 'flex-start' }}>
              {lang === 'en' ? 'Español' : 'English'}
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      
      <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'flex-end', paddingTop: 68 }}>
        <img src="https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=1920&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(44,24,16,0.85), rgba(44,24,16,0.2))' }}></div>
        <div style={{ position: 'relative', padding: 'clamp(40px,8vw,80px) clamp(24px,6vw,72px)', maxWidth: 700 }}>
          <span style={{ display: 'inline-block', backgroundColor: '#d4813a', color: '#fff', padding: '6px 18px', borderRadius: 2, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>
            Allapattah · Miami
          </span>
          <h1 style={{ fontFamily: 'Merriweather, serif', fontSize: 'clamp(3rem, 9vw, 6rem)', fontWeight: 900, color: '#fff', lineHeight: 0.95, marginBottom: 20, textShadow: '0 3px 20px rgba(0,0,0,0.7)' }}>
            El Tamarindo Cafe
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'rgba(255,255,255,0.85)', marginBottom: 36, lineHeight: 1.6, maxWidth: 520 }}>
            {t.tagline}
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="#menu" className="btn-primary">{t.viewMenu}</a>
            <a href="#contact" className="btn-outline">{t.contactUs}</a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ backgroundColor: '#ede0cc', padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>
            Allapattah • Miami, FL
          </p>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, marginBottom: 24, lineHeight: 1.2 }}>
            {t.ourStory}
          </h2>
          <div style={{ width: 60, height: 3, backgroundColor: '#8b4513', margin: '0 auto 32px' }}></div>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#6b5344', maxWidth: 700, margin: '0 auto 32px' }}>
            El Tamarindo Cafe has been a beloved fixture in Allapattah, serving authentic Central American cuisine to Miami\'s diverse community. Every dish is prepared with care, passion, and the finest ingredients we can source.
          </p>
          <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap', marginTop: 40 }}>
            {[
              { n: 'Allapattah', l: lang==='en'?'Neighborhood':'Vecindario' },
              { n: 'Central American', l: lang==='en'?'Cuisine':'Cocina' },
              { n: 'Miami, FL', l: lang==='en'?'Location':'Ubicación' },
            ].map(item => (
              <div key={item.n} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Merriweather, serif', fontSize: '1.4rem', fontWeight: 700, color: '#8b4513' }}>{item.n}</div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6b5344', marginTop: 4 }}>{item.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" style={{ backgroundColor: '#faf6f0', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>
              El Tamarindo Cafe
            </p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {t.ourMenu}
            </h2>
            <div style={{ width: 60, height: 3, backgroundColor: '#8b4513', margin: '0 auto' }}></div>
          </div>
          <div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.5rem', fontWeight: 700, color: '#8b4513', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #d9c4a8' }}>
              Especialidades
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Baleadas</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$8</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Flour tortilla, beans, cream, crumbled cheese</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Pupusas Revueltas</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$5</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Cheese, beans, and chicharrón masa</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Plato Típico</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$15</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Beef, rice, beans, plantains, sour cream</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Yuca con Chicharrón</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$11</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Boiled yuca, crispy pork, pickled cabbage</p>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.5rem', fontWeight: 700, color: '#8b4513', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #d9c4a8' }}>
              Sopas
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Sopa de Mariscos</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$16</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Seafood soup, yuca, plantains, coconut base</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Caldo de Res</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$12</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Beef bone broth, vegetables, corn</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Sopa de Pollo</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$11</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Chicken soup with vegetables and rice</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Sopa de Frijoles</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$9</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Black bean soup, cream, tortillas on the side</p>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.5rem', fontWeight: 700, color: '#8b4513', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #d9c4a8' }}>
              Antojitos
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Elotes Asados</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$6</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Grilled corn on the cob, mayo, cheese, chili</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Enchiladas Ticas</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$10</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Corn tortilla, potato, meat, salad</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Tamales de Maíz</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$6</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Traditional corn tamales, banana leaf</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Empanadas de Frijol</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$7</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Crispy black bean empanadas, fresh cream</p>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.5rem', fontWeight: 700, color: '#8b4513', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #d9c4a8' }}>
              Bebidas
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Horchata</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$4</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Rice milk with cinnamon and vanilla</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Agua de Jamaica</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$4</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Hibiscus flower iced tea, lightly sweetened</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Café Negro</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$3</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Strong Central American black coffee</p>
              </div>
              <div style={{ backgroundColor: '#faf6f0', border: '1px solid #d9c4a8', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '1rem', color: '#2c1810', lineHeight: 1.3, flex: 1 }}>Refresco del Día</h4>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$4</span>
                </div>
                <p style={{ color: '#6b5344', fontSize: '0.875rem', lineHeight: 1.6 }}>Daily fresh fruit agua fresca</p>
              </div>
            </div>
          </div></div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ backgroundColor: '#ede0cc', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {t.photoGallery}
            </h2>
            <div style={{ width: 60, height: 3, backgroundColor: '#8b4513', margin: '0 auto' }}></div>
          </div>
          
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
          
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=800&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe food photo 1"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=850&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe food photo 2"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe food photo 3"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=950&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe food photo 4"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1000&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe food photo 5"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1050&q=80&fit=crop&auto=format" alt="El Tamarindo Cafe food photo 6"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
        </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ backgroundColor: '#faf6f0', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {t.getInTouch}
            </h2>
            <div style={{ width: 60, height: 3, backgroundColor: '#8b4513', margin: '0 auto' }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
            {/* Info */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {[
                  { label: t.phone, val: <a href="tel:3056341111" style={{ color: '#8b4513', textDecoration: 'none', fontWeight: 600 }}>(305) 634-1111</a> },
                  { label: t.email, val: <a href="mailto:eltamarindocafe@gmail.com" style={{ color: '#8b4513', textDecoration: 'none', fontWeight: 600 }}>eltamarindocafe@gmail.com</a> },
                  { label: t.address, val: t.addressVal },
                  { label: t.hours, val: t.hoursVal },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8b4513', fontWeight: 700, marginBottom: 6 }}>{item.label}</div>
                    <div style={{ color: '#6b5344', fontSize: '1rem' }}>{item.val}</div>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/3056341111" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 32, backgroundColor: '#25D366', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.657 0-3.217-.48-4.527-1.303l-.325-.19-3.366 1.001.96-3.514-.207-.343A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
                </svg>
                WhatsApp
              </a>
            </div>
            {/* Form */}
            <div>
              {formState.sent ? (
                <div style={{ padding: 24, backgroundColor: '#f5ede0', borderRadius: 8, textAlign: 'center', border: '1px solid #d9c4a8' }}>
                  <p style={{ color: '#8b4513', fontWeight: 600, fontSize: '1.1rem' }}>{t.sent}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { key: 'name', label: t.yourName, type: 'text' },
                    { key: 'email', label: t.yourEmail, type: 'email' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5344', marginBottom: 6 }}>{f.label}</label>
                      <input type={f.type} required value={formState[f.key]}
                        onChange={e => setFormState(prev => ({ ...prev, [f.key]: e.target.value }))}
                        style={{ width: '100%', padding: '12px 16px', backgroundColor: '#fff9f2', border: '1.5px solid #c8a882', borderRadius: 6, color: '#2c1810', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5344', marginBottom: 6 }}>{t.yourMessage}</label>
                    <textarea required rows={4} value={formState.message}
                      onChange={e => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      style={{ width: '100%', padding: '12px 16px', backgroundColor: '#fff9f2', border: '1.5px solid #c8a882', borderRadius: 6, color: '#2c1810', fontSize: '0.95rem', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
                    {t.send}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: '#2c1810', color: '#fff', padding: '56px 24px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ fontFamily: 'Merriweather, serif', fontSize: '1.6rem', fontWeight: 700, color: '#8b4513', marginBottom: 12 }}>El Tamarindo Cafe</div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>Allapattah, Miami, FL</p>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8b4513', marginBottom: 16, fontWeight: 700 }}>Contact</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href="tel:3056341111" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontSize: '0.9rem' }}>(305) 634-1111</a>
                <a href="mailto:eltamarindocafe@gmail.com" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontSize: '0.9rem' }}>eltamarindocafe@gmail.com</a>
                <a href="https://wa.me/3056341111" style={{ color: '#25D366', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>WhatsApp</a>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8b4513', marginBottom: 16, fontWeight: 700 }}>Hours</div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.8 }}>Mon – Friday: 11am – 10pm<br/>Saturday – Sunday: 10am – 11pm</p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>© 2026 El Tamarindo Cafe. {t.rights}.</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
              {t.by}{' '}
              <a href="https://goldshark-marketing.com" target="_blank" rel="noopener noreferrer"
                 style={{ color: '#8b4513', textDecoration: 'none', fontWeight: 600 }}>
                GoldShark Marketing
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp button ── */}
      <a href="https://wa.me/3056341111" target="_blank" rel="noopener noreferrer"
        style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 999, backgroundColor: '#25D366', borderRadius: '50%', width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.4)', textDecoration: 'none' }}
        aria-label="WhatsApp">
        <svg width="28" height="28" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.657 0-3.217-.48-4.527-1.303l-.325-.19-3.366 1.001.96-3.514-.207-.343A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
        </svg>
      </a>

    </div>
  );
}
