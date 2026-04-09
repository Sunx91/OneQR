'use client';

import React from 'react';
import { PageShell } from '@/components/layout/PageShell';
import './page.css';

export default function Documentation() {
    return (
    <PageShell variant="docs">
      <div className="docs-container">
        <aside className="docs-sidebar">
          <h3>Contents</h3>
          <ul>
            <li><a href="#introduction" className="active">Introduction</a></li>
            <li><a href="#architecture">Zero-Friction Architecture</a></li>
            <li><a href="#export-formats">Export Formats</a></li>
            <li><a href="#vcard">vCard QR Generation</a></li>
            <li><a href="#privacy">Privacy & Security</a></li>
          </ul>
        </aside>

        <main className="docs-content">
          <h1 id="introduction">Documentation</h1>
          <p className="lead">
            Welcome to the official documentation for OneQR. Learn how to leverage our robust, client-side engine to generate high-fidelity, infinite-scaling vector QR codes without signing up.
          </p>

          <h2 id="architecture">Zero-Friction Architecture</h2>
          <p>
            OneQR is built entirely on a local generation model. The moment you load the page, the application is ready. Instead of relying on a remote API server to process your URLs or encode your vCard structures, we use advanced Web APIs combined with a highly optimized Canvas rendering engine to draw the QR code natively inside your browser.
          </p>
          <p>
            When you interact with the generator—whether changing foreground colors, adjusting dot shapes, or uploading center-placed logo marks—the engine recompiles your data synchronously within milliseconds.
          </p>

          <div className="note-box">
            <p><strong>Note:</strong> Because the processing happens locally, your connection speeds never throttle your workflow. Even offline, you can generate precise outputs.</p>
          </div>

          <h2 id="export-formats">Export Formats</h2>
          <p>
            We natively intercept the payload via <code>getRawData()</code> enabling output in the highest possible resolutions.
          </p>
          <ul>
            <li><strong>PNG (Raster):</strong> Optimal for digital sharing. Supports transparency and high resolutions. We allow quick copies strictly wrapping this raw layer directly to your OS clipboard.</li>
            <li><strong>SVG (Vector):</strong> The absolute best choice for printing, architectural signage, and permanent decals. A vector QR code can be scaled infinitely strictly maintaining 100% scanning edge precision.</li>
          </ul>

          <h2 id="vcard">vCard QR Generation</h2>
          <p>
            A standout feature is the Universal vCard string template encoded straight into the module. We map standard payload formats natively:
          </p>
          <div className="code-block">
{`BEGIN:VCARD
VERSION:3.0
N:LastName;FirstName;;;
FN:FirstName LastName
ORG:Organization Name
TEL;TYPE=CELL:+15550000000
EMAIL:email@example.com
END:VCARD`}
          </div>
          <p>
            When scanned, iOS and Android devices detect this <code>VERSION:3.0</code> signature and instantly prompt the user to &quot;Add to Contacts&quot;.
          </p>

          <h2 id="privacy">Privacy & Security</h2>
          <p>
            <strong>We do not track your links. We do not store your contacts.</strong>
          </p>
          <p>
            Most modern QR code generator tools force you into &quot;Dynamic QR Codes&quot;, which map to a redirect layer on their server. If you stop paying your subscription, your QR code breaks. 
          </p>
          <p>
            OneQR enforces strict <strong>Static QR Codes</strong>. The matrix of dots plotted directly encodes your raw data. Your code is immortal—it will work perfectly in 100 years, requiring absolutely zero cloud reliance.
          </p>
        </main>
      </div>
    </PageShell>
  );
}
