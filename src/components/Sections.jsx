import React, { forwardRef } from 'react';
import { MapPin, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { ASSETS, SECTIONS } from '../utils/constants';

export const AboutSection = forwardRef(({ isVisible }, ref) => (
  <section
    id={SECTIONS.ABOUT}
    ref={ref}
    className={`section section-padding container reveal fade-up ${isVisible ? 'visible' : ''}`}
  >
    <div className="about-grid">
      <div>
        <h4 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>WHO WE ARE</h4>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Redefining the Skyline.</h2>
        <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
          Established in 2024, Aura Developments has emerged as a visionary in the real estate sector.
          Inspired by global architectural icons, we strive to create spaces that are timeless,
          functional, and breathtakingly beautiful.
        </p>
      </div>
      <div style={{ overflow: 'hidden' }}>
        <img src={ASSETS.about} alt="Architecture" className="about-img" />
      </div>
    </div>
  </section>
));

export const ServicesSection = forwardRef(({ isVisible }, ref) => (
  <section
    id={SECTIONS.SERVICES}
    ref={ref}
    className={`section section-padding container reveal fade-right ${isVisible ? 'visible' : ''}`}
  >
    <h2 style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>Our Expertise</h2>
    <div className="services-list">
      {[
        { id: '01', title: 'Residential Development', desc: 'Crafting bespoke homes.' },
        { id: '02', title: 'Commercial Spaces', desc: 'Offices that inspire innovation.' },
        { id: '03', title: 'Interior Architecture', desc: 'Curated design from the inside out.' },
        { id: '04', title: 'Property Management', desc: 'Seamless asset stewardship.' },
      ].map((service) => (
        <div key={service.id} className="service-item">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="service-num">{service.id}</span>
            <span className="service-title">{service.title}</span>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>{service.desc}</span>
        </div>
      ))}
    </div>
  </section>
));

export const ProjectsSection = forwardRef(({ isVisible }, ref) => (
  <section
    id={SECTIONS.PROJECTS}
    ref={ref}
    className={`section section-padding reveal pop ${isVisible ? 'visible' : ''}`}
    style={{ background: 'var(--surface)' }}
  >
    <div className="container">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'end',
          marginBottom: '4rem',
        }}
      >
        <h2 style={{ fontSize: '3rem' }}>Selected Works</h2>
        <button className="btn">View All</button>
      </div>
      <div className="project-grid">
        {[
          { img: ASSETS.project1, title: 'The Obsidian Villa', loc: 'Beverly Hills, CA' },
          { img: ASSETS.project2, title: 'Aura Tower', loc: 'Dubai, UAE', style: { marginTop: '4rem' } },
          { img: ASSETS.project3, title: 'Serenity Lofts', loc: 'London, UK' },
        ].map((proj, i) => (
          <div key={i} className="project-card" style={proj.style || {}}>
            <img src={proj.img} alt={proj.title} />
            <div className="project-info">
              <h3>{proj.title}</h3>
              <p>{proj.loc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
));

export const ContactSection = forwardRef(({ isVisible }, ref) => (
  <section
    id={SECTIONS.CONTACT}
    ref={ref}
    className={`section section-padding container reveal fade-up ${isVisible ? 'visible' : ''}`}
  >
    <div className="contact-split">
      <div>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Begin the Conversation.</h2>
        <p style={{ marginBottom: '3rem' }}>
          Whether you are looking for your next investment or your forever home, our team is ready to guide you.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { icon: <MapPin color="var(--accent)" />, text: '1234 Skyline Blvd, Business Bay, Dubai' },
            { icon: <Mail color="var(--accent)" />, text: 'hello@auradevelopments.com' },
            { icon: <Phone color="var(--accent)" />, text: '+971 4 123 4567' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {item.icon}
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '3rem' }}>
          <Instagram size={24} style={{ cursor: 'pointer' }} />
          <Linkedin size={24} style={{ cursor: 'pointer' }} />
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        {['Name', 'Email'].map((placeholder) => (
          <div key={placeholder} className="form-group">
            <input
              type={placeholder === 'Email' ? 'email' : 'text'}
              className="form-input"
              placeholder={placeholder}
              required
            />
          </div>
        ))}
        <div className="form-group">
          <select className="form-input" defaultValue="" required>
            <option value="" disabled>
              Interested in...
            </option>
            <option>Buying Property</option>
            <option>Investment</option>
            <option>General Inquiry</option>
          </select>
        </div>
        <div className="form-group">
          <textarea className="form-input" rows="4" placeholder="Message" required />
        </div>
        <button className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
          Send Message
        </button>
      </form>
    </div>
  </section>
));

export const Footer = () => (
  <footer
    style={{
      borderTop: '1px solid var(--surface)',
      padding: '4rem 0',
      textAlign: 'center',
      color: 'var(--text-muted)',
    }}
  >
    <p>&copy; 2024 Aura Developments. All rights reserved.</p>
  </footer>
);
