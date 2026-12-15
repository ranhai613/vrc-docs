(() => {
  const base = new URL("../", document.currentScript.src).pathname;
  const path = window.location.pathname.replace(/\/+$/, "/");
  const key = "vrc-docs-stocking-language-chosen";

  try {
    if (path !== base) {
      sessionStorage.setItem(key, "1");
      return;
    }
    if (sessionStorage.getItem(key) === "1") return;
  } catch {
    // A blocked storage API must not prevent manual language navigation.
    return;
  }

  const languages = navigator.languages || [navigator.language || ""];
  let target = "";

  for (const language of languages.map((lang) => lang.toLowerCase())) {
    if (language.startsWith("ja")) {
      target = "ja/";
      break;
    }

    if (language.startsWith("zh")) {
      target = "zh-Hans/";
      break;
    }
  }

  if (!target) return;

  sessionStorage.setItem(key, "1");
  window.location.replace(base + target + window.location.search + window.location.hash);
})();
