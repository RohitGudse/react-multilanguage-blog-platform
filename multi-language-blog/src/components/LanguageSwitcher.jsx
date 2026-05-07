import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <select
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      className="text-black px-2"
    >
      <option value="en">English</option>
      <option value="hi">Hindi</option>
    </select>
  );
}

export default LanguageSwitcher;