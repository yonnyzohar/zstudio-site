import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, DISCORD_URL, EDITOR_REPO_URL, EDITOR_LICENSE_URL } from './site';

const Footer: React.FC = () => {
  return (
    <footer className="footer" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)', padding: '20px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', color: '#e5e7eb' }}>
      <p style={{ margin: '20px 0', fontSize: '0.9em' }}>Follow Us</p>
      <ul id="brxe-rjwxku" className="brxe-social-icons" style={{ display: 'flex', justifyContent: 'center', gap: '15px', listStyle: 'none', padding: 0, margin: '15px 0' }} aria-label="Social Media Links">
        <li className="repeater-item has-link" style={{ display: 'inline-block' }}>
          <a href="https://www.linkedin.com/company/zstudiosltd" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', transition: 'background 0.3s ease, transform 0.3s ease' }}>
            <i className="fab fa-linkedin-in icon" style={{ color: '#e5e7eb', fontSize: '20px' }}></i>
          </a>
        </li>
        <li className="repeater-item has-link" style={{ display: 'inline-block' }}>
          <a href="https://x.com/ZoharYonny41440" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', transition: 'background 0.3s ease, transform 0.3s ease' }}>
            <i className="fab fa-twitter icon" style={{ color: '#e5e7eb', fontSize: '20px' }}></i>
          </a>
        </li>
        <li className="repeater-item has-link" style={{ display: 'inline-block' }}>
          <a href="https://www.youtube.com/@zStudio-f9r" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', transition: 'background 0.3s ease, transform 0.3s ease' }}>
            <i className="fab fa-youtube icon" style={{ color: '#e5e7eb', fontSize: '20px' }}></i>
          </a>
        </li>
        <li className="repeater-item has-link" style={{ display: 'inline-block' }}>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" aria-label="Join us on Discord" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', transition: 'background 0.3s ease, transform 0.3s ease' }}>
            <i className="fab fa-discord icon" style={{ color: '#e5e7eb', fontSize: '20px' }}></i>
          </a>
        </li>
      </ul>

      <div className="footer-contact">
        <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email">{CONTACT_EMAIL}</a>
      </div>
      <p style={{ margin: '20px 0', fontSize: '0.9em' }}>
        <Link to="/contact" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>Contact</Link> | <Link to="/licensing" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>Licensing</Link> | <Link to="/terms" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>T&C</Link> | <Link to="/privacy" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>Privacy Policy</Link> | <Link to="/swf-importer" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>SWF Importer</Link> | <a href={EDITOR_REPO_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>Source code</a>
      </p>
      <p style={{ margin: '10px 0', fontSize: '0.85em', color: '#9ca3af' }}>
        zStudio is open source under the <a href={EDITOR_LICENSE_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>AGPL-3.0 licence</a>. <Link to="/licensing" style={{ color: '#14b8a6', textDecoration: 'none', transition: 'color 0.3s ease' }}>Commercial licences</Link> are available from zStudios Ltd.
      </p>
      <div style={{ margin: '20px 0', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
        <a href="https://launchstag.com" target="_blank" rel="noopener">
          <img src="https://launchstag.com/badge-light.svg" alt="Featured on Launchstag" width="198" height="62" />
        </a>
        <a href="https://tools.cafe" target="_blank" rel="noopener">
          <img src="https://tools.cafe/b/light.svg" alt="Featured on tools.cafe" width="198" height="62" />
        </a>
      </div>
      
      <span id="timestamp">© 2026 zStudio - All Rights Reserved</span>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            const year = new Date().getFullYear();
            document.getElementById('timestamp').innerHTML = \`© \${year} zStudio - All Rights Reserved\`;
          `,
        }}
      />
    </footer>
  );
};

export default Footer;