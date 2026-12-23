import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 20;
const framePath = (index: number) =>
  `/images/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

const chapters = [
  {
    eyebrow: '01 — حضور استثنائي',
    title: 'الفخامة،\nبلا تنازل',
    description: 'تصميم يفرض حضوره من النظرة الأولى، تفاصيل متقنة، وشخصية تجمع القوة بالأناقة الهادئة',
    side: 'copy-left',
  },
  {
    eyebrow: '02 — حرفية التفاصيل',
    title: 'كل تفصيلة\nلها حكاية',
    description: 'مساحات رحبة، خامات مختارة بعناية، واهتمام بالتفاصيل يجعل كل رحلة تجربة مختلفة',
    side: 'copy-right',
  },
  {
    eyebrow: '03 — قوة متزنة',
    title: 'قوة تتحرك\nبذكاء',
    description: 'تجربة LX 700h الهجينة تجمع بين الأداء الواثق والراحة المصممة للرحلات الطويلة',
    side: 'copy-left',
  },
] as const;

function App() {
  const experienceRef = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(0);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [brandOnlyHeader, setBrandOnlyHeader] = useState(false);
  const performanceRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const images: HTMLImageElement[] = [];
    for (let index = 0; index < TOTAL_FRAMES; index += 1) {
      const image = new Image();
      image.src = framePath(index);
      images.push(image);
    }

    let animationFrame = 0;
    const update = () => {
      const section = experienceRef.current;
      if (!section) return;
      const distance = section.offsetHeight - window.innerHeight;
      const travelled = Math.max(0, -section.getBoundingClientRect().top);
      const nextProgress = distance > 0 ? Math.min(1, travelled / distance) : 0;
      setProgress(nextProgress);
      setFrame(Math.min(TOTAL_FRAMES - 1, Math.round(nextProgress * (TOTAL_FRAMES - 1))));
      setBrandOnlyHeader(Boolean(performanceRef.current && performanceRef.current.getBoundingClientRect().top <= window.innerHeight * 0.55));
    };

    const onScroll = () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (animationFrame) cancelAnimationFrame(animationFrame);
      images.forEach((image) => { image.src = ''; });
    };
  }, []);

  const chapterIndex = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
  const chapter = chapters[chapterIndex];
  const centeredHero = window.innerWidth <= 900;
  const copyTravel = window.innerWidth <= 680 ? 14 : 48;
  return (
    <main>
      <header className={`site-header ${brandOnlyHeader ? 'brand-only' : ''}`}>
        <a className="brand" href="#top" aria-label="لكزس — الرئيسية">
          <img className="brand-logo" src="/brand/lexus-logo.svg" alt="LEXUS" />
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="التنقل الرئيسي">
          <a href="#experience" onClick={() => setMenuOpen(false)}>التجربة</a>
          <a href="#design" onClick={() => setMenuOpen(false)}>التصميم</a>
          <a href="#performance" onClick={() => setMenuOpen(false)}>الأداء</a>
          <a href="#technology" onClick={() => setMenuOpen(false)}>التقنيات</a>
        </nav>

        <a className="header-cta" href="#experience">اكتشف LX 700h <span>↗</span></a>
        <button
          className={`menu-toggle ${menuOpen ? 'is-active' : ''}`}
          type="button"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </header>

      <section className="scroll-experience" id="experience" ref={experienceRef} aria-label="تجربة لكزس التفاعلية">
        <div className="experience-sticky" id="top">
          <img
            className="hero-frame"
            src={framePath(frame)}
            alt="لكزس LX 700h بلون ذهبي شامبانيا"
            draggable="false"
            fetchPriority="high"
          />
          <div className="hero-image-overlay" aria-hidden="true" />
          <div className="hero-content-gradient" aria-hidden="true" />
          <div className="experience-meta">
            <span>LEXUS LX 700h</span>
            <span>2025 · HYBRID ELECTRIC</span>
          </div>
          <div className="chapter-copy chapter-copy-moving" key={chapterIndex} style={{ transform: centeredHero ? `translate3d(calc(-50% - ${progress * copyTravel}vw), -50%, 0)` : `translate3d(${-progress * copyTravel}vw, 0, 0)` }}>
            <p className="chapter-eyebrow">{chapter.eyebrow}</p>
            <h1>{chapter.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
            <p className="chapter-description">{chapter.description}</p>
            {chapterIndex === 0 && (
              <a className="text-link" href="#design">اكتشف التفاصيل <span>←</span></a>
            )}
          </div>

          <div className="experience-bottom">
            <span className="scroll-hint"><i /> مرّر لاكتشاف التجربة</span>
            <span className="experience-index">01 / 03</span>
          </div>
        </div>
      </section>

      <section className="intro-strip" id="design">
        <div className="section-kicker"><span /> إرث من التميّز</div>
        <div className="intro-content">
          <p className="intro-label">THE LUXURY SUV</p>
          <h2>حضورٌ لا يحتاج<br />إلى تعريف</h2>
          <p>من أول خط في التصميم إلى آخر لمسة في المقصورة، صُممت LX لتمنحك إحساساً مختلفاً بالطريق</p>
        </div>
        <img className="intro-model-logo" src="/brand/lexus-logo.svg" alt="Lexus LX 700h" />
      </section>

      <section className="feature-section" id="performance" ref={performanceRef}>
        <div className="section-heading">
          <div>
            <p className="section-kicker"><span /> فلسفة الأداء</p>
            <h2>قوة بثقة<br /><em>راحة بلا حدود</em></h2>
          </div>
          <p className="section-lead">هندسة متوازنة تمنحك إحساساً بالقوة والهدوء، داخل المدينة وخارجها</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-card-dark">
            <img className="feature-image" src="/images/card1.jpg" alt="تفاصيل منظومة الأداء الهجين في لكزس LX 700h" loading="lazy" />
            <span className="feature-index">01 / POWER</span>
            <div className="feature-symbol">◈</div>
            <h3>أداء هجين متطور</h3>
            <p>استجابة واثقة تجمع بين محرك الاحتراق والطاقة الكهربائية</p>
          </article>
          <article className="feature-card feature-card-light">
            <img className="feature-image" src="/images/card2.jpg" alt="المقصورة الداخلية الفاخرة في لكزس LX 700h" loading="lazy" />
            <span className="feature-index">02 / COMFORT</span>
            <div className="feature-symbol">✳</div>
            <h3>راحة استثنائية</h3>
            <p>تفاصيل داخلية مصممة لتجعل المسافات الطويلة أكثر سلاسة</p>
          </article>
          <article className="feature-card feature-card-gold">
            <img className="feature-image" src="/images/card3.jpg" alt="تفاصيل الخامات والحرفية اليابانية في لكزس LX 700h" loading="lazy" />
            <span className="feature-index">03 / CRAFT</span>
            <div className="feature-symbol">⌁</div>
            <h3>حرفية يابانية</h3>
            <p>عناية دقيقة بالخامات والتفاصيل، تعكس فلسفة تاكومي</p>
          </article>
        </div>
      </section>

      <div className="closing-scene">
        <section className="technology-section" id="technology">
          <div className="technology-copy">
            <p className="section-kicker"><span /> تجربة تتجاوز القيادة</p>
            <h2>كل رحلة،<br /><em>بمستوى آخر</em></h2>
            <p>اكتشف عالماً من التقنيات المصممة لتضع الراحة والثقة في قلب كل رحلة</p>
            <a className="outline-link" href="#top">العودة إلى الأعلى <span>↑</span></a>
          </div>
        </section>

        <footer className="site-footer">
          <a className="brand footer-brand" href="#top" aria-label="LEXUS — العودة إلى الأعلى">
            <img className="brand-logo" src="/brand/lexus-logo.svg" alt="LEXUS" />
          </a>
          <nav className="footer-nav" aria-label="روابط الفوتر">
            <a href="#experience">التجربة</a>
            <a href="#design">التصميم</a>
            <a href="#performance">الأداء</a>
            <a href="#technology">التقنيات</a>
          </nav>
          <p>تجربة رقمية تحتفي بفلسفة لكزس في الفخامة</p>
          <span>© 2025 LEXUS LX 700h EXPERIENCE</span>
        </footer>
      </div>
    </main>
  );
}

export default App;
