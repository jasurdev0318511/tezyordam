import { HeartPulse } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export default function Footer() {
  const { t } = useApp();
  return (
    <footer className="ty-footer">
      <div className="ty-footer-inner">
        <div className="ty-footer-brand">
          <HeartPulse size={16} />
          <span>TezYordam</span>
        </div>
        <p className="ty-footer-text">{t.footer.text}</p>
      </div>
    </footer>
  );
}
