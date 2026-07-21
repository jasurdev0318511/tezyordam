import { useState, useRef, useEffect } from "react";
import { Globe, Check } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { LANGUAGE_LIST } from "../i18n/index.js";

export default function LanguageSwitcher() {
  const { langCode, setLangCode } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const current = LANGUAGE_LIST.find((l) => l.code === langCode);

  return (
    <div className="ty-lang-wrap" ref={ref}>
      <button className="ty-lang-btn" onClick={() => setOpen((o) => !o)}>
        <Globe size={15} />
        <span>{current ? current.code.toUpperCase() : "EN"}</span>
      </button>
      {open && (
        <div className="ty-lang-menu">
          {LANGUAGE_LIST.map((l) => (
            <div
              key={l.code}
              className={"ty-lang-item" + (l.code === langCode ? " active" : "")}
              onClick={() => {
                setLangCode(l.code);
                setOpen(false);
              }}
            >
              <span>{l.name}</span>
              {l.code === langCode && <Check size={14} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
