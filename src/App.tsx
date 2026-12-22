function App() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Lexus home">LEXUS</a>
        <span className="header-caption">THE LUXURY SUV EXPERIENCE</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">2025 · LX 700h</p>
          <h1 id="hero-title">Power refined.<br />Presence defined.</h1>
          <p className="hero-description">
            An interactive experience dedicated to the Lexus LX 700h.
          </p>
          <span className="status-note">EXPERIENCE IN DEVELOPMENT</span>
        </div>

        <div className="vehicle-stage" aria-label="Vehicle media will appear here">
          <span className="stage-label">VEHICLE VISUAL</span>
          <span className="stage-placeholder">MEDIA ASSETS<br />COMING SOON</span>
        </div>

        <div className="hero-footer">
          <span>LEXUS LX 700h</span>
          <span>01 / 05 — EXPERIENCE VIEWS</span>
        </div>
      </section>
    </main>
  );
}

export default App;