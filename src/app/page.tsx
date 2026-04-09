'use client';

import React, { useState, useEffect, useRef } from 'react';
import NextLink from 'next/link';
import type QRCodeStylingType from 'qr-code-styling';
import {
  QrCode,
  Link,
  Wifi,
  Contact,
  AtSign,
  ShieldCheck,
  Info,
  SlidersHorizontal,
  Image as ImageIcon,
  Download,
  Copy,
  Share,
  Zap,
  Shield,
  PenTool,
  RefreshCcwDot,
  Globe,
  Mail,
  Lock,
  User,
  Briefcase,
  Phone,
  Sun,
  Moon
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'url' | 'wifi' | 'contact'>('url');
  const [urlInput, setUrlInput] = useState('https://your-architectural-site.com');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEncryption, setWifiEncryption] = useState('WPA');
  const [wifiHidden, setWifiHidden] = useState(false);

  const [contactFirst, setContactFirst] = useState('');
  const [contactLast, setContactLast] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const [qrData, setQrData] = useState('https://your-architectural-site.com');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [dotType, setDotType] = useState<'square' | 'dots' | 'rounded' | 'classy'>('square');
  const [resolution, setResolution] = useState(1024);
  const [format, setFormat] = useState<'png' | 'svg' | 'pdf'>('png');
  const [logo, setLogo] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const qrRef = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStylingType | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    let data = '';
    if (activeTab === 'url') {
      data = urlInput || 'https://example.com';
    } else if (activeTab === 'wifi') {
      const enc = wifiEncryption === 'nopass' ? '' : wifiEncryption;
      data = `WIFI:T:${enc};S:${wifiSsid};P:${wifiPassword};H:${wifiHidden ? 'true' : 'false'};;`;
    } else if (activeTab === 'contact') {
      data = `BEGIN:VCARD\nVERSION:3.0\nN:${contactLast};${contactFirst};;;\nFN:${contactFirst} ${contactLast}\nORG:${contactOrg}\nTEL;TYPE=CELL:${contactPhone}\nEMAIL:${contactEmail}\nEND:VCARD`;
    }
    setQrData(data);
  }, [activeTab, urlInput, wifiSsid, wifiPassword, wifiEncryption, wifiHidden, contactFirst, contactLast, contactOrg, contactPhone, contactEmail]);

  useEffect(() => {
    // Dynamically import QRCodeStyling to avoid SSR errors
    import('qr-code-styling').then(({ default: QRCodeStyling }) => {
      qrCode.current = new QRCodeStyling({
        width: 250,
        height: 250,
        data: qrData,
        margin: 10,
        qrOptions: { typeNumber: 0, mode: 'Byte', errorCorrectionLevel: 'Q' },
        imageOptions: { hideBackgroundDots: true, imageSize: 0.4, margin: 5 },
        dotsOptions: { type: dotType, color: fgColor },
        backgroundOptions: { color: bgColor },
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
      dotsOptions: { type: dotType, color: fgColor },
      backgroundOptions: { color: bgColor },
      image: logo || undefined
    });
  }, [qrData, fgColor, bgColor, dotType, logo]);

  const handleDownload = () => {
    if (!qrCode.current) return;
    const dlFormat = format === 'pdf' ? 'svg' : format;
    qrCode.current.download({
      extension: dlFormat as any,
      name: 'oneqr-code'
    });
  };

  const handleCopy = async () => {
    if (!qrCode.current) return;
    try {
      const blob = await qrCode.current.getRawData('png');
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob as Blob })
        ]);
        alert('QR Code copied to clipboard as PNG!');
      }
    } catch (err) {
      console.error('Failed to copy image', err);
      // Fallback
      navigator.clipboard.writeText(qrData);
      alert('Copied QR Data text to clipboard (Image copy not supported).');
    }
  };

  const handleShare = async () => {
    if (!qrCode.current) return;
    try {
      const blob = await qrCode.current.getRawData('png');
      if (blob && navigator.share && navigator.canShare) {
        const file = new File([blob as Blob], 'oneqr-code.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'OneQR Code',
            text: 'Here is my generated QR code.',
            files: [file]
          });
        } else {
          alert('Your browser does not support sharing files natively.');
        }
      } else {
        alert('Native Web Share API is not supported on this device/browser.');
      }
    } catch (err) {
      console.error('Error sharing', err);
    }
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

  const resetDefaults = () => {
    setFgColor('#000000');
    setBgColor('#ffffff');
    setDotType('square');
    setResolution(1024);
    setLogo(null);
  };

  return (
    <>
      <header>
        <div className="logo">
          <div className="logo-icon">
            <QrCode size={20} />
          </div>
          <span className="logo-text">OneQR</span>
        </div>
        <nav className="nav-links">
          <NextLink href="/" className="active">Generator</NextLink>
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

      <main>
        <section className="hero">
          <h1>Precision Crafted <span>QRs.</span></h1>
          <p>
            The architect&apos;s tool for high-fidelity QR codes. No login, no
            tracking, just professional-grade vector output.
          </p>
        </section>

        <section className="app-grid">
          <div className="controls-area">
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'url' ? 'active' : ''}`}
                onClick={() => setActiveTab('url')}
              ><Link size={16} /> URL</button>
              <button
                className={`tab ${activeTab === 'wifi' ? 'active' : ''}`}
                onClick={() => setActiveTab('wifi')}
              ><Wifi size={16} /> WiFi</button>
              <button
                className={`tab ${activeTab === 'contact' ? 'active' : ''}`}
                onClick={() => setActiveTab('contact')}
              ><Contact size={16} /> Contact</button>
            </div>

            <div>
              {activeTab === 'url' && (
                <>
                  <div className="input-container">
                    <AtSign size={20} color="#9ca3af" />
                    <input
                      type="text"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://your-architectural-site.com"
                    />
                  </div>
                  <div className="badge-wrapper">
                    <ShieldCheck size={14} color="#5b4dff" />
                    STATIC QR – NEVER EXPIRES
                    <Info size={14} color="#9ca3af" style={{ marginLeft: '4px' }} />
                  </div>
                </>
              )}

              {activeTab === 'wifi' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="input-container">
                    <Wifi size={20} color="#9ca3af" />
                    <input
                      type="text"
                      value={wifiSsid}
                      onChange={(e) => setWifiSsid(e.target.value)}
                      placeholder="Network Name (SSID)"
                    />
                  </div>
                  <div className="input-container">
                    <Lock size={20} color="#9ca3af" />
                    <input
                      type="text"
                      value={wifiPassword}
                      onChange={(e) => setWifiPassword(e.target.value)}
                      placeholder="Password"
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div className="input-container" style={{ padding: '12px 16px' }}>
                      <Shield size={20} color="#9ca3af" style={{ flexShrink: 0 }} />
                      <select
                        style={{ background: 'transparent', outline: 'none', border: 'none', flexGrow: 1, color: "inherit", fontSize: "0.875rem", fontFamily: 'inherit', fontWeight: 500, cursor: 'pointer' }}
                        value={wifiEncryption}
                        onChange={(e) => setWifiEncryption(e.target.value)}
                      >
                        <option value="WPA">WPA/WPA2/WPA3</option>
                        <option value="WEP">WEP</option>
                        <option value="nopass">No Password</option>
                      </select>
                    </div>
                    <div className="input-container" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', width: '100%' }}>
                        <input
                          type="checkbox"
                          checked={wifiHidden}
                          onChange={(e) => setWifiHidden(e.target.checked)}
                          style={{ accentColor: '#5b4dff', width: '16px', height: '16px', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Hidden Network</span>
                      </label>
                    </div>
                  </div>
                  <div className="badge-wrapper">
                    <ShieldCheck size={14} color="#5b4dff" />
                    CONNECT INSTANTLY – NO TYPING
                    <Info size={14} color="#9ca3af" style={{ marginLeft: '4px' }} />
                  </div>
                </div>
              )}

              {activeTab === 'contact' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>First Name</label>
                      <input
                        type="text" value={contactFirst} onChange={(e) => setContactFirst(e.target.value)}
                        placeholder="e.g. Julian"
                        style={{ width: '100%', background: '#f3f4f6', border: '1px solid transparent', padding: '14px 16px', borderRadius: '10px', fontSize: '1rem', outline: 'none' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Last Name</label>
                      <input
                        type="text" value={contactLast} onChange={(e) => setContactLast(e.target.value)}
                        placeholder="e.g. Mercer"
                        style={{ width: '100%', background: '#f3f4f6', border: '1px solid transparent', padding: '14px 16px', borderRadius: '10px', fontSize: '1rem', outline: 'none' }}
                      />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Organization</label>
                    <input
                      type="text" value={contactOrg} onChange={(e) => setContactOrg(e.target.value)}
                      placeholder="e.g. Architectural Precision Ltd."
                      style={{ width: '100%', background: '#f3f4f6', border: '1px solid transparent', padding: '14px 16px', borderRadius: '10px', fontSize: '1rem', outline: 'none' }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Phone Number</label>
                      <input
                        type="text" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        style={{ width: '100%', background: '#f3f4f6', border: '1px solid transparent', padding: '14px 16px', borderRadius: '10px', fontSize: '1rem', outline: 'none' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>Email Address</label>
                      <input
                        type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="julian@example.com"
                        style={{ width: '100%', background: '#f3f4f6', border: '1px solid transparent', padding: '14px 16px', borderRadius: '10px', fontSize: '1rem', outline: 'none' }}
                      />
                    </div>
                  </div>
                  <div className="badge-wrapper" style={{ marginTop: '4px' }}>
                    <ShieldCheck size={14} color="#5b4dff" />
                    vCARD FORMAT – UNIVERSAL SUPPORT
                    <Info size={14} color="#9ca3af" style={{ marginLeft: '4px' }} />
                  </div>
                </div>
              )}
            </div>

            <div className="customization-card">
              <div className="customization-header">
                <h2><SlidersHorizontal size={20} /> Customization</h2>
                <button className="btn-reset" onClick={resetDefaults}>Reset Defaults</button>
              </div>

              <div className="grid-2">
                <div className="control-group">
                  <label>COLOR PALETTE</label>
                  <div className="colors-picker">
                    <div className="color-swatch-box">
                      <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} />
                      <span>Foreground</span>
                    </div>
                    <div className="color-swatch-box">
                      <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
                      <span>Background</span>
                    </div>
                  </div>
                </div>

                <div className="control-group">
                  <label>DOT PATTERN</label>
                  <div className="dots-picker">
                    {(['square', 'dots', 'rounded', 'classy'] as const).map(type => (
                      <button
                        key={type}
                        className={`dot-btn ${dotType === type ? 'active' : ''}`}
                        onClick={() => setDotType(type)}
                      >
                        <span className={type}></span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="control-group">
                <label>BRAND MARK (OPTIONAL)</label>
                <div className="drop-zone" onClick={() => document.getElementById('logo-upload')?.click()}>
                  <input
                    type="file"
                    id="logo-upload"
                    hidden
                    accept="image/png, image/jpeg, image/svg+xml"
                    onChange={handleLogoUpload}
                  />
                  <div className="icon-box">
                    <ImageIcon size={20} />
                  </div>
                  <p>Drop your logo here</p>
                  <small>SVG, PNG or JPG (Max 2MB)</small>
                </div>
              </div>

              <div className="control-group resolution-slider">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ margin: 0 }}>RESOLUTION PRECISION</label>
                  <span style={{ color: '#5b4dff', fontWeight: 600, fontSize: '0.875rem' }}>{resolution} px</span>
                </div>
                <input
                  type="range"
                  min="300" max="2048" step="1"
                  value={resolution}
                  onChange={(e) => setResolution(parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="preview-wrap">
            <div className="preview-card">
              <div className="qr-canvas-wrapper" ref={qrRef}>
                {/* QR rendered here */}
              </div>

              <button className="btn-primary" onClick={handleDownload}>
                <Download size={20} /> Download QR
              </button>

              <div className="btn-group">
                <button className="btn-secondary" onClick={handleCopy}><Copy size={16} /> Copy</button>
                <button className="btn-secondary" onClick={handleShare}><Share size={16} /> Share</button>
              </div>

              <div className="export-formats">
                <span>EXPORT FORMATS</span>
                <div className="radio-group">
                  <label>
                    <input type="radio" checked={format === 'png'} onChange={() => setFormat('png')} /> PNG
                  </label>
                  <label>
                    <input type="radio" checked={format === 'svg'} onChange={() => setFormat('svg')} /> SVG
                  </label>
                  <label>
                    <input type="radio" checked={format === 'pdf'} onChange={() => setFormat('pdf')} /> PDF
                  </label>
                </div>
              </div>
            </div>

            <div className="pro-tip">
              <Zap size={24} />
              <div>
                <strong style={{ display: 'block', marginBottom: '4px' }}>Pro Tip: Vector Perfect</strong>
                <p style={{ opacity: 0.9 }}>Download as SVG for infinite scaling without losing sharpness—perfect for architectural signage and large prints.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="feature-card">
            <div className="icon-box"><Shield size={24} /></div>
            <h3>Privacy Architecture</h3>
            <p>We don&apos;t store your data or track your links. Your QR code is generated entirely in your browser.</p>
          </div>
          <div className="feature-card">
            <div className="icon-box"><PenTool size={24} /></div>
            <h3>Vector Fidelity</h3>
            <p>Our generator uses high-precision algorithms to ensure every dot is perfectly aligned for 100% scan rates.</p>
          </div>
          <div className="feature-card">
            <div className="icon-box"><RefreshCcwDot size={24} /></div>
            <h3>No Expiration</h3>
            <p>Static QR codes contain the actual data, meaning they work forever without needing a subscription.</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-left">
          <strong>OneQR</strong>
          <span style={{ color: '#6b7280' }}>&copy; 2024 OneQR. Built for creators.</span>
        </div>
        <div className="footer-center">
          <NextLink href="#">Privacy Policy</NextLink>
          <NextLink href="#">Terms of Service</NextLink>
        </div>
        <div className="footer-right">
          <div className="social-circle"><Globe size={16} /></div>
          <div className="social-circle"><Mail size={16} /></div>
        </div>
      </footer>
    </>
  );
}
