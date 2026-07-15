import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LOCALES, setLocale } from "./i18n";
import "./App.scss";

function App() {
  const [name, setName] = useState("");
  const [greetedName, setGreetedName] = useState("");
  const { i18n, t } = useTranslation();

  return (
    <main className="container">
      <div className="language-switcher" role="group" aria-label={t("language.label")}>
        {LOCALES.map((locale) => (
          <button
            className={i18n.resolvedLanguage === locale ? "active" : undefined}
            key={locale}
            onClick={() => void setLocale(locale)}
            type="button"
          >
            {t(`language.${locale}`)}
          </button>
        ))}
      </div>

      <h1>{t("home.title")}</h1>
      <p className="tagline">{t("home.tagline")}</p>

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          setGreetedName(name.trim());
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder={t("greeting.placeholder")}
          value={name}
        />
        <button disabled={!name.trim()} type="submit">
          {t("greeting.action")}
        </button>
      </form>
      {greetedName && <p className="greeting">{t("greeting.result", { name: greetedName })}</p>}
    </main>
  );
}

export default App;
