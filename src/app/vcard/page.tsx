'use client';

import React, { useState, useEffect, useRef } from 'react';
import NextLink from 'next/link';
import type QRCodeStylingType from 'qr-code-styling';
import { 
  User, 
  Palette, 
  Camera, 
  Download, 
  Copy, 
  Share, 
  History, 
  Contact, 
  ShieldCheck, 
  Grid, 
  Triangle, 
  Circle,
  Sun,
  Moon
} from 'lucide-react';
import './page.css';

export default function VCardGenerator() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [accentColor, setAccentColor] = useState('#5b4dff');
  const [dotType, setDotType] = useState<'square' | 'dots' | 'rounded'>('square');
  const [logo, setLogo] = useState<string | null>(null);

  const [qrData, setQrData] = useState('BEGIN:VCARD\nVERSION:3.0\nEND:VCARD');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const qrRef = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStylingType | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'light';
    setTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    let fn = [];
    if (firstName) fn.push(firstName);
    if (lastName) fn.push(lastName);
    const fullName = fn.join(' ');
    
    const vcard = `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${fullName}
ORG:${organization}
TEL;TYPE=CELL:${phone}
EMAIL:${email}
END:VCARD`;
    setQrData(vcard);
  }, [firstName, lastName, organization, phone, email]);

  useEffect(() => {
    import('qr-code-styling').then(({ default: QRCodeStyling }) => {
      qrCode.current = new QRCodeStyling({
        width: 250,
        height: 250,
        data: qrData,
        margin: 10,
        qrOptions: { typeNumber: 0, mode: 'Byte', errorCorrectionLevel: 'Q' },
        imageOptions: { hideBackgroundDots: true, imageSize: 0.4, margin: 5 },
        dotsOptions: { type: dotType, color: accentColor },
        backgroundOptions: { color: '#ffffff' },
        image: logo || undefined
      });

      if (qrRef.current) {
        qrRef.current.innerHTML = '';
        qrCode.current.append(qrRef.current);
      }
    });
  }, []);

  useEffect(() => {
    if (!qrCode.current) return;
    qrCode.current.update({
      data: qrData,
      dotsOptions: { type: dotType, color: accentColor },
      image: logo || undefined
    });
  }, [qrData, accentColor, dotType, logo]);

  const handleDownload = () => {
    if (!qrCode.current) return;
    qrCode.current.download({
      extension: 'png',
      name: 'vcard-qr'
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogo(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <header style={{ background: 'transparent', backdropFilter: 'none' }}>
        <div className="logo" style={{ color: '#111827' }}>
          <span className="logo-text">OneQR</span>
        </div>
        <nav className="nav-links">
          <NextLink href="/">Generator</NextLink>
          <NextLink href="/docs">Documentation</NextLink>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            onClick={toggleTheme}
            style={{ 
              background: 'var(--control-bg)', 
              border: 'none', 
              padding: '8px', 
              borderRadius: '8px', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)',
              transition: 'background 0.2s'
            }}
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 24px 64px' }}>
        <section className="contact-hero">
          <h1>vCard Contact QR</h1>
          <p>
            Generate a professional digital business card. Scanning this QR code will automatically add your contact details to any smartphone&apos;s address book.
          </p>
        </section>

        <section className="app-grid">
          {/* Left Column */}
          <div className="controls-area">
            
            {/* Card 1: Contact Form */}
            <div className="form-card">
              <div className="form-card-header">
                <User size={24} /> Contact Information
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="e.g. Julian" value={firstName} onChange={e => setFirstName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="e.g. Mercer" value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>
                <div className="form-group full-width">
                  <label>Organization</label>
                  <input type="text" placeholder="e.g. Architectural Precision Ltd." value={organization} onChange={e => setOrganization(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="text" placeholder="+1 (555) 000-0000" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="julian@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>
            </div>

            {/* Card 2: Customization */}
            <div className="form-card">
              <div className="form-card-header">
                <Palette size={24} color="#5b4dff" /> Design Customization
              </div>
              
              <div className="theme-options">
                <div className="theme-col">
                  <span className="theme-col-label">Accent Color</span>
                  <div className="color-circles">
                    <div className={`color-circle cc-blue ${accentColor === '#5b4dff' ? 'active' : ''}`} onClick={() => setAccentColor('#5b4dff')}></div>
                    <div className={`color-circle cc-black ${accentColor === '#111827' ? 'active' : ''}`} onClick={() => setAccentColor('#111827')}></div>
                    <div className={`color-circle cc-brown ${accentColor === '#9a3412' ? 'active' : ''}`} onClick={() => setAccentColor('#9a3412')}></div>
                    <div className={`color-circle cc-gray ${accentColor === '#4b5563' ? 'active' : ''}`} onClick={() => setAccentColor('#4b5563')}></div>
                  </div>
                </div>

                <div className="theme-col">
                  <span className="theme-col-label">Pattern</span>
                  <div className="pattern-boxes">
                    <div className={`pattern-box ${dotType === 'square' ? 'active' : ''}`} onClick={() => setDotType('square')}><Grid size={18} /></div>
                    <div className={`pattern-box ${dotType === 'rounded' ? 'active' : ''}`} onClick={() => setDotType('rounded')}><Triangle size={18} /></div>
                    <div className={`pattern-box ${dotType === 'dots' ? 'active' : ''}`} onClick={() => setDotType('dots')}><Circle size={18} /></div>
                  </div>
                </div>

                <div className="theme-col">
                  <span className="theme-col-label">Logo Overlay</span>
                  <input type="file" id="logo-upload-vcard" hidden accept="image/png, image/jpeg, image/svg+xml" onChange={handleLogoUpload} />
                  <button className="btn-upload" onClick={() => document.getElementById('logo-upload-vcard')?.click()}>
                    <Camera size={18} color="#6b7280" /> Upload logo
                  </button>
                </div>
              </div>
            </div>
            
          </div>

          {/* Right Column */}
          <div className="preview-wrap">
            <div className="preview-card" style={{ marginBottom: '24px', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '24px', right: '24px', background: '#111827', color: 'white', padding: '4px 10px', borderRadius: '12px', fontSize: '0.625rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', zIndex: 2 }}>
                <ShieldCheck size={12} /> STATIC QR
              </div>
              
              <div className="qr-canvas-wrapper" ref={qrRef} style={{ background: '#f9fafb' }}>
                {/* QR rendered here */}
              </div>

              <button className="btn-primary" onClick={handleDownload} style={{ background: '#5b4dff' }}>
                <Download size={20} /> Download QR
              </button>

              <div className="btn-group">
                <button className="btn-secondary" style={{ background: '#f3f4f6' }}><Copy size={16} /> Copy Link</button>
                <button className="btn-secondary" style={{ background: '#f3f4f6' }}><Share size={16} /> Share</button>
              </div>

              <div style={{ textAlign: 'center', marginTop: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                   <History size={14} /> Static QR - Never Expires & No Scan Limits
                </span>
              </div>
            </div>

            <div className="right-features">
              <div className="small-feature-card">
                <Contact size={20} color="#5b4dff" />
                <h4>Standard vCard</h4>
                <p>Compatible with iOS, Android, and Outlook contacts.</p>
              </div>
              <div className="small-feature-card">
                <ShieldCheck size={20} color="#5b4dff" />
                <h4>Privacy First</h4>
                <p>Data is encoded directly in the QR. No tracking scripts.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: 'none', background: '#f9fafb', padding: '32px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <strong style={{ fontSize: '0.875rem', color: '#111827' }}>OneQR</strong>
          <div style={{ display: 'flex', gap: '32px', fontSize: '0.875rem', color: '#6b7280' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</a>
          </div>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>&copy; 2024 OneQR. Architectural Precision.</span>
        </div>
      </footer>
    </>
  );
}
