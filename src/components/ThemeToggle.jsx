import { Moon, Sun } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export default function ThemeToggle() {
  const { dark, setDark } = useApp();
  return (
    <button className="ty-icon-btn" onClick={() => setDark((d) => !d)} aria-label="toggle theme">
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
