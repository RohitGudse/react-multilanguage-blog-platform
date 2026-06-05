import React from "react";

const LanguageSwitcher = ({ language, setLanguage }) => {
  return (
    <div>
      <button onClick={() => setLanguage("en")}>English</button>
      <button onClick={() => setLanguage("hi")}>Hindi</button>
      <button onClick={() => setLanguage("mr")}>Marathi</button>
    </div>
  );
};

export default LanguageSwitcher;