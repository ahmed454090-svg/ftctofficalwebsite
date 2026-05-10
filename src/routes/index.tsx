import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: FTCFPortal,
})

function FTCFPortal() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState<'fund' | 'support'>('fund')

  const toggleTheme = () => setDarkMode((d) => !d)

  return (
    <div className={darkMode ? 'dark-mode' : ''} style={{ minHeight: '100vh' }}>
      <style>{`
        :root {
          --primary: #00d4ff;
          --accent: #c5a059;
          --navy: #0a192f;
          --surface: #ffffff;
          --bg: #f8fafc;
          --text: #1e293b;
          --glass: rgba(255, 255, 255, 0.8);
        }
        .dark-mode {
          --bg: #020617;
          --surface: #0f172a;
          --text: #f8fafc;
          --glass: rgba(15, 23, 42, 0.9);
          --navy: #000000;
        }
        .ftcf-wrap * { box-sizing: border-box; }
        .ftcf-wrap {
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', system-ui, sans-serif;
          overflow-x: hidden;
          transition: background 0.3s, color 0.3s;
        }

        /* HEADER */
        .ftcf-header {
          position: sticky; top: 0; z-index: 1000;
          background: var(--glass);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(197, 160, 89, 0.2);
          padding: 12px 0;
        }
        .ftcf-container {
          max-width: 1200px; margin: auto;
          display: flex; justify-content: space-between; align-items: center;
          padding: 0 20px;
        }
        .ftcf-logo {
          display: flex; align-items: center; gap: 15px;
          font-weight: 800; font-size: 1.4rem;
          color: var(--accent); letter-spacing: 2px;
        }
        .ftcf-logo-img {
          height: 50px;
          border-radius: 8px;
          filter: drop-shadow(0 0 5px var(--accent));
          object-fit: contain;
          background: var(--accent);
          display: flex; align-items: center; justify-content: center;
          padding: 6px 12px;
          font-size: 0.9rem; font-weight: 900;
        }
        .ftcf-nav {
          display: flex; gap: 25px; align-items: center;
        }
        .ftcf-nav a {
          text-decoration: none; color: var(--text);
          font-size: 0.85rem; font-weight: 600; text-transform: uppercase;
          transition: color 0.2s;
        }
        .ftcf-nav a:hover { color: var(--accent); }
        .ftcf-theme-btn {
          background: var(--accent); color: white;
          border: none; padding: 10px 20px;
          border-radius: 50px; cursor: pointer;
          font-weight: bold; font-size: 0.75rem;
          box-shadow: 0 4px 15px rgba(197, 160, 89, 0.3);
          transition: all 0.2s;
        }
        .ftcf-theme-btn:hover { opacity: 0.9; }

        /* HERO */
        .ftcf-hero {
          background: radial-gradient(circle at top right, var(--navy), #1e293b);
          color: white; padding: 100px 20px; text-align: center;
          clip-path: ellipse(150% 100% at 50% 0%);
        }
        .ftcf-hero h1 {
          font-size: clamp(2rem, 6vw, 3.5rem);
          margin: 0; font-weight: 900; letter-spacing: -1px;
        }
        .ftcf-hero-sub {
          color: var(--accent); font-size: 1.2rem;
          font-weight: 500; margin-top: 15px;
          letter-spacing: 3px; text-transform: uppercase;
        }
        .ftcf-hero-quote {
          margin-top: 30px; font-size: 1.1rem;
          opacity: 0.9; font-weight: 300;
        }

        /* STATS */
        .ftcf-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 20px; margin-top: -50px; padding: 0 20px;
          max-width: 1200px; margin-left: auto; margin-right: auto;
          position: relative; z-index: 10;
        }
        .ftcf-stat-card {
          background: var(--surface); padding: 30px;
          border-radius: 20px; text-align: center;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border-bottom: 5px solid var(--accent);
          transition: background 0.3s;
        }
        .ftcf-stat-card h3 {
          margin: 0; font-size: 1.8rem; color: var(--accent);
        }
        .ftcf-stat-card p {
          margin: 5px 0 0; font-weight: 600; opacity: 0.7; color: var(--text);
        }

        /* SECTIONS */
        .ftcf-section {
          padding: 80px 20px;
          max-width: 1200px; margin: auto;
        }
        .ftcf-section-title {
          text-align: center; margin-bottom: 40px;
          color: var(--text); font-size: clamp(1.5rem, 3vw, 2rem);
        }

        /* PORTAL */
        .ftcf-portal-container {
          background: var(--surface); border-radius: 30px; padding: 40px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.05);
          transition: background 0.3s;
        }
        .ftcf-tabs {
          display: flex; gap: 10px; justify-content: center; margin-bottom: 30px;
          flex-wrap: wrap;
        }
        .ftcf-tab-btn {
          padding: 15px 35px; border: none;
          background: #e2e8f0; border-radius: 12px;
          cursor: pointer; font-weight: 700; color: #64748b;
          transition: all 0.2s;
        }
        .dark-mode .ftcf-tab-btn {
          background: #1e293b; color: #94a3b8;
        }
        .ftcf-tab-btn.active {
          background: var(--accent); color: white;
          box-shadow: 0 10px 20px rgba(197, 160, 89, 0.3);
        }
        .ftcf-iframe-wrapper {
          width: 100%; height: 700px; border-radius: 20px;
          overflow: hidden; border: 2px solid rgba(197, 160, 89, 0.1);
        }
        .ftcf-iframe-wrapper iframe { width: 100%; height: 100%; border: none; }

        /* SUPPORT PANEL */
        .ftcf-support-panel {
          display: flex; align-items: center; justify-content: center;
          flex-direction: column; padding: 100px 20px; text-align: center;
          min-height: 400px;
        }
        .ftcf-support-panel i { font-size: 4rem; color: #25D366; margin-bottom: 20px; }
        .ftcf-support-panel h2 { color: var(--text); }
        .ftcf-support-panel p { color: var(--text); opacity: 0.7; }

        /* BANK GRID */
        .ftcf-bank-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        .ftcf-bank-card {
          background: linear-gradient(135deg, var(--navy), #1e293b);
          color: white; padding: 40px; border-radius: 24px;
          position: relative; overflow: hidden;
        }
        .ftcf-bank-card::after {
          content: ''; position: absolute;
          top: -50px; right: -50px;
          width: 150px; height: 150px;
          background: rgba(197, 160, 89, 0.1); border-radius: 50%;
        }
        .ftcf-bank-label {
          color: var(--accent); font-weight: bold;
          font-size: 0.8rem; text-transform: uppercase;
        }
        .ftcf-bank-card h3 { margin: 10px 0; }
        .ftcf-bank-account {
          background: rgba(255,255,255,0.1); padding: 15px;
          border-radius: 10px; margin-top: 20px;
          font-family: monospace; font-size: 1.1rem;
          word-break: break-all;
        }

        /* REVIEWS */
        .ftcf-reviews-container {
          display: flex; gap: 25px; overflow-x: auto;
          padding: 20px 0; scrollbar-width: none;
        }
        .ftcf-reviews-container::-webkit-scrollbar { display: none; }
        .ftcf-review-card {
          min-width: 320px; background: var(--surface); padding: 30px;
          border-radius: 20px; border: 1px solid rgba(197, 160, 89, 0.2);
          position: relative; transition: background 0.3s;
        }
        .ftcf-review-card i {
          color: var(--accent); font-size: 2rem; opacity: 0.2;
          position: absolute; top: 20px; right: 20px;
        }
        .ftcf-review-card p { color: var(--text); }
        .ftcf-review-card strong { color: var(--text); }

        /* FORM */
        .ftcf-form-wrap { max-width: 700px; margin: auto; }
        .ftcf-input {
          width: 100%; padding: 15px; margin-bottom: 20px;
          border-radius: 12px; border: 1px solid #cbd5e1;
          background: var(--bg); color: var(--text);
          outline: none; font-size: 1rem; transition: all 0.2s;
        }
        .ftcf-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 4px rgba(197, 160, 89, 0.1);
        }
        .ftcf-btn {
          background: var(--accent); color: white; padding: 20px;
          border: none; border-radius: 12px; font-weight: 800;
          cursor: pointer; width: 100%; text-transform: uppercase;
          letter-spacing: 2px; font-size: 1rem; transition: opacity 0.2s;
        }
        .ftcf-btn:hover { opacity: 0.9; }

        /* FOOTER */
        .ftcf-footer {
          background: var(--navy); color: white;
          padding: 60px 20px; text-align: center;
          border-top: 4px solid var(--accent);
        }
        .ftcf-footer p { opacity: 0.7; margin: 8px 0; }
        .ftcf-footer-tiny {
          opacity: 0.4; font-size: 0.7rem; letter-spacing: 2px;
        }

        @media (max-width: 640px) {
          .ftcf-nav { gap: 12px; }
          .ftcf-nav a { font-size: 0.75rem; }
          .ftcf-portal-container { padding: 20px; }
          .ftcf-iframe-wrapper { height: 500px; }
        }
      `}</style>

      <div className="ftcf-wrap">
        {/* HEADER */}
        <header className="ftcf-header">
          <div className="ftcf-container">
            <div className="ftcf-logo">
              <span className="ftcf-logo-img">FTCF</span>
              <span>FTCF ELITE</span>
            </div>
            <nav className="ftcf-nav">
              <a href="#portal">E-Portal</a>
              <a href="#bank">Wealth</a>
              <a href="#reviews">Testimonials</a>
              <a href="#contact">Apply</a>
              <button className="ftcf-theme-btn" onClick={toggleTheme}>
                <i className={`fas fa-${darkMode ? 'sun' : 'moon'}`}></i>{' '}
                SWITCH MODE
              </button>
            </nav>
          </div>
        </header>

        {/* HERO */}
        <div className="ftcf-hero">
          <p className="ftcf-hero-sub">Official Institutional Access</p>
          <h1>Family Trust &amp; Care Foundation</h1>
          <div className="ftcf-hero-quote">
            &ldquo;Amanat me khiyant Nahi, Behtreen Nizam he Hamari Kamyabi&rdquo;
          </div>
        </div>

        {/* STATS */}
        <div className="ftcf-stats-grid">
          <div className="ftcf-stat-card">
            <h3>20</h3><p>Elite Members</p>
          </div>
          <div className="ftcf-stat-card">
            <h3>100%</h3><p>Transparency</p>
          </div>
          <div className="ftcf-stat-card">
            <h3>Live</h3><p>Fund Audit</p>
          </div>
          <div className="ftcf-stat-card">
            <h3>24/7</h3><p>Admin Support</p>
          </div>
        </div>

        {/* PORTAL */}
        <section id="portal" className="ftcf-section">
          <div className="ftcf-portal-container">
            <h2 className="ftcf-section-title">Digital Management Vault</h2>
            <div className="ftcf-tabs">
              <button
                className={`ftcf-tab-btn${activeTab === 'fund' ? ' active' : ''}`}
                onClick={() => setActiveTab('fund')}
              >
                Central Reserve
              </button>
              <button
                className={`ftcf-tab-btn${activeTab === 'support' ? ' active' : ''}`}
                onClick={() => setActiveTab('support')}
              >
                Private Support
              </button>
            </div>

            {activeTab === 'fund' && (
              <div className="ftcf-iframe-wrapper">
                <iframe
                  src="https://totalbalancerecord.netlify.app"
                  title="Central Reserve"
                />
              </div>
            )}

            {activeTab === 'support' && (
              <div className="ftcf-support-panel">
                <i className="fab fa-whatsapp"></i>
                <h2>Encrypted Admin Access</h2>
                <p>Verify your identity to unlock personal ledger records.</p>
                <a
                  href="https://wa.me/923422735966"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ftcf-btn"
                  style={{ textDecoration: 'none', display: 'inline-block', width: 'auto', padding: '15px 50px' }}
                >
                  Secure Chat
                </a>
              </div>
            )}
          </div>
        </section>

        {/* BANKING */}
        <section id="bank" className="ftcf-section" style={{ paddingTop: 0 }}>
          <h2 className="ftcf-section-title">Institutional Banking Details</h2>
          <div className="ftcf-bank-grid">
            <div className="ftcf-bank-card">
              <p className="ftcf-bank-label">Primary Reserve</p>
              <h3>Meezan Bank</h3>
              <p style={{ opacity: 0.8 }}>Title: Afzaal Ahmed</p>
              <div className="ftcf-bank-account">PK21MEZN0000300111444971</div>
            </div>
            <div className="ftcf-bank-card">
              <p className="ftcf-bank-label">Digital Wallet</p>
              <h3>EasyPaisa / JazzCash</h3>
              <p style={{ opacity: 0.8 }}>Title: Muhammad Zareen Official</p>
              <div className="ftcf-bank-account">03449461259</div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="ftcf-section" style={{ paddingTop: 0 }}>
          <h2 className="ftcf-section-title">Community Trust</h2>
          <div className="ftcf-reviews-container">
            {[
              { quote: "The most professional digital system I've seen for a family trust.", author: 'Senior Director' },
              { quote: 'Complete transparency. Every contribution is visible and audited.', author: 'Founding Member' },
              { quote: 'Fastest emergency aid processing thanks to the digital portal.', author: 'General Member' },
              { quote: 'A benchmark for others to follow. Truly Mughal style.', author: 'Trust Trustee' },
            ].map(({ quote, author }) => (
              <div key={author} className="ftcf-review-card">
                <i className="fas fa-quote-right"></i>
                <p>&ldquo;{quote}&rdquo;</p>
                <strong>- {author}</strong>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="ftcf-section" style={{ paddingTop: 0 }}>
          <div className="ftcf-portal-container ftcf-form-wrap">
            <h2 className="ftcf-section-title">Assistance Application</h2>
            <AssistanceForm />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="ftcf-footer">
          <div className="ftcf-logo" style={{ justifyContent: 'center', marginBottom: '20px' }}>
            <span className="ftcf-logo-img" style={{ fontSize: '1.2rem' }}>FTCF</span>
          </div>
          <p>&copy; 2026 Family Trust &amp; Care Foundation. All Rights Reserved.</p>
          <p className="ftcf-footer-tiny">SECURED BY MUGHAL BROTHERS CYBER-INFRASTRUCTURE</p>
        </footer>
      </div>
    </div>
  )
}

function AssistanceForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', category: '', details: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: 'var(--accent)', marginBottom: '20px', display: 'block' }}></i>
        <h3 style={{ color: 'var(--text)' }}>Application Submitted</h3>
        <p style={{ color: 'var(--text)', opacity: 0.7 }}>The committee will review your request and respond shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="ftcf-input"
        type="text"
        placeholder="Member Official Name"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <select
        className="ftcf-input"
        required
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="" disabled>Assistance Category</option>
        <option>Critical Medical Aid</option>
        <option>Wedding Grant</option>
        <option>Interest-Free Loan (Qarz-e-Hasna)</option>
      </select>
      <textarea
        className="ftcf-input"
        rows={5}
        placeholder="State your case for the committee review..."
        value={form.details}
        onChange={(e) => setForm({ ...form, details: e.target.value })}
      />
      <button type="submit" className="ftcf-btn">
        Authorize &amp; Submit
      </button>
    </form>
  )
}
