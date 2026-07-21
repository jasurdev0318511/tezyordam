import { Link } from "react-router-dom";
import { ListChecks, Languages, Brain, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export default function Home() {
  const { t } = useApp();

  const features = [
    { icon: ListChecks, title: t.home.feature1Title, desc: t.home.feature1Desc },
    { icon: Languages, title: t.home.feature2Title, desc: t.home.feature2Desc },
    { icon: Brain, title: t.home.feature3Title, desc: t.home.feature3Desc },
  ];

  return (
    <div className="ty-page">
      <section className="ty-hero">
        <div className="ty-pulse-line ty-hero-pulse" aria-hidden="true">
          <svg viewBox="0 0 600 60" preserveAspectRatio="none">
            <polyline points="0,30 140,30 165,8 190,52 215,30 600,30" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <h1 className="ty-hero-title">{t.home.title}</h1>
        <p className="ty-hero-sub">{t.home.subtitle}</p>
        <div className="ty-cta-row">
          <Link to="/guides" className="ty-btn-primary">
            {t.home.ctaGuides} <ArrowRight size={16} />
          </Link>
          <Link to="/quiz" className="ty-btn-secondary">
            {t.home.ctaQuiz}
          </Link>
        </div>
        <div className="ty-stat-card">
          <div className="ty-stat-num">{t.home.statNumber}</div>
          <div className="ty-stat-label">{t.home.statLabel}</div>
        </div>
      </section>

      <section className="ty-features">
        <h2 className="ty-section-title">{t.home.featuresTitle}</h2>
        <div className="ty-features-grid">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div className="ty-feature-card" key={i}>
                <div className="ty-feature-icon">
                  <Icon size={20} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
