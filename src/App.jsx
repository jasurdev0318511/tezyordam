import { HashRouter, Routes, Route } from "react-router-dom";
import { useApp } from "./context/AppContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Guides from "./pages/Guides.jsx";
import Quiz from "./pages/Quiz.jsx";
import Contacts from "./pages/Contacts.jsx";

export default function App() {
  const { dark } = useApp();

  return (
    <div className={dark ? "ty-root theme-dark" : "ty-root theme-light"}>
      <HashRouter>
        <Header />
        <main className="ty-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </main>
        <Footer />
      </HashRouter>
    </div>
  );
}
