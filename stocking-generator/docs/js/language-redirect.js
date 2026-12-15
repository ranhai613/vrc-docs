(() => {
  const base = new URL("../", document.currentScript.src).pathname;
  const path = window.location.pathname.replace(/\/+$/, "/");
  const key = "vrc-docs-stocking-language-chosen";
  const manualRoot = path.replace(/index\.html$/, "");
  const isManualHome = [base, base + "ja/", base + "zh-Hans/"].includes(manualRoot);

  let locale = "";
  try {
    if (path !== base) {
      sessionStorage.setItem(key, "1");
    } else if (sessionStorage.getItem(key) !== "1") {
      const languages = navigator.languages || [navigator.language || ""];
      const supported = languages.map((language) => language.toLowerCase())
        .find((language) => language.startsWith("ja") || language.startsWith("zh"));
      if (supported) {
        locale = supported.startsWith("ja") ? "ja/" : "zh-Hans/";
        sessionStorage.setItem(key, "1");
      }
    }
  } catch {
    // A blocked storage API must not prevent manual language navigation.
  }

  if (!isManualHome) return;

  const anchor = window.location.hash.slice(1);
  const sections = [
    "basic-usage", "examples", "color-settings", "custom-material", "limitations",
    "field-reference", "advanced-exclusion-colliders", "qa",
  ];
  const parent = new Map([
    ["color-presets", "color-settings"],
    ["custom-shader", "custom-material"],
    ["_1", "limitations"],
    ["exclusion-colliders-workflow", "advanced-exclusion-colliders"],
    ["second-root", "advanced-exclusion-colliders"],
    ["tips", "advanced-exclusion-colliders"],
  ]);
  const section = sections.includes(anchor)
    ? anchor
    : (anchor.startsWith("qa-") ? "qa" : parent.get(anchor));
  if (!locale && !section) return;

  const destination = locale ? base + locale : manualRoot;
  const suffix = section ? section + "/" : "";
  const hash = anchor === "_1" ? "#limitations" : window.location.hash;
  window.location.replace(destination + suffix + window.location.search + hash);
})();
