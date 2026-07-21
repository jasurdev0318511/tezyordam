import { useState } from "react";
import { Shield, Siren, Flame, Info } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import COUNTRIES from "../data/countries.js";

export default function Contacts() {
  const { t } = useApp();
  const [countryIdx, setCountryIdx] = useState(0);
  const country = COUNTRIES[countryIdx];

  return (
    <div className="ty-page">
      <section className="ty-page-header">
        <h1>{t.contactsPage.title}</h1>
        <p>{t.contactsPage.subtitle}</p>
      </section>

      <div className="ty-contacts-select">
        <label htmlFor="country-select">{t.common.selectCountry}</label>
        <select id="country-select" value={countryIdx} onChange={(e) => setCountryIdx(Number(e.target.value))}>
          {COUNTRIES.map((c, i) => (
            <option value={i} key={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="ty-contacts-grid">
        <a className="ty-contact-card" href={`tel:${country.police}`}>
          <Shield size={26} />
          <div className="ty-contact-label">{t.contactsPage.police}</div>
          <div className="ty-contact-num">{country.police}</div>
          <span className="ty-contact-call">{t.common.emergencyCall}</span>
        </a>
        <a className="ty-contact-card" href={`tel:${country.ambulance}`}>
          <Siren size={26} />
          <div className="ty-contact-label">{t.contactsPage.ambulance}</div>
          <div className="ty-contact-num">{country.ambulance}</div>
          <span className="ty-contact-call">{t.common.emergencyCall}</span>
        </a>
        <a className="ty-contact-card" href={`tel:${country.fire}`}>
          <Flame size={26} />
          <div className="ty-contact-label">{t.contactsPage.fire}</div>
          <div className="ty-contact-num">{country.fire}</div>
          <span className="ty-contact-call">{t.common.emergencyCall}</span>
        </a>
      </div>

      <div className="ty-contacts-note">
        <Info size={16} />
        <p>{t.contactsPage.note}</p>
      </div>
    </div>
  );
}
