import { useApp } from "../context/AppContext.jsx";
import GuideCard from "../components/GuideCard.jsx";

export default function Guides() {
  const { t } = useApp();

  return (
    <div className="ty-page">
      <section className="ty-page-header">
        <h1>{t.guidesPage.title}</h1>
        <p>{t.guidesPage.subtitle}</p>
      </section>
      <section className="ty-guides-list">
        {t.guides.map((guide, i) => (
          <GuideCard guide={guide} index={i} key={guide.id} />
        ))}
      </section>
    </div>
  );
}
