import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const ICONS = {
  cpr: "M4 12h3l2 6 4-14 2 8h5",
  choking: "M12 4a4 4 0 0 1 4 4c0 3-4 6-4 10-0-4-4-7-4-10a4 4 0 0 1 4-4z",
  bleeding: "M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z",
  burns: "M8 3c0 3-4 4-4 8a5 5 0 0 0 10 0c0-2-2-3-2-5 2 1 3 3 3 5a6 6 0 0 1-12 0c0-5 5-6 5-8z",
  fracture: "M6 18L18 6M9 6l3 3M15 15l3 3M6 6l2 2M16 16l2 2",
  fainting: "M3 15l4-4 3 3 5-6 3 3h3",
};

export default function GuideCard({ guide, index }) {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const path = ICONS[guide.id] || ICONS.cpr;

  return (
    <div className={"ty-guide-card" + (open ? " open" : "")}>
      <button className="ty-guide-head" onClick={() => setOpen((o) => !o)}>
        <div className="ty-guide-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={path} />
          </svg>
        </div>
        <div className="ty-guide-head-text">
          <div className="ty-guide-num">{String(index + 1).padStart(2, "0")}</div>
          <div className="ty-guide-title">{guide.title}</div>
          <div className="ty-guide-summary">{guide.summary}</div>
        </div>
        <ChevronDown size={20} className={"ty-guide-chevron" + (open ? " open" : "")} />
      </button>
      {open && (
        <div className="ty-guide-body">
          <div className="ty-pulse-line" aria-hidden="true">
            <svg viewBox="0 0 300 40" preserveAspectRatio="none">
              <polyline points="0,20 60,20 75,5 90,35 105,20 300,20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <ol className="ty-steps-list">
            {guide.steps.map((step, i) => (
              <li key={i}>
                <span className="ty-step-num">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
