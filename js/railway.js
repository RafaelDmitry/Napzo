/*
 * Interaction references from 21st.dev. Native CSS and JS implementations.
 * Horizontal Theme Wipe Toggle · Arunachalam · https://21st.dev/@arunachalam/components/theme-wipe-toggle
 * Magic Button (no rainbow) · Lucas Bassetti · https://21st.dev/@lucasbassetti/components/magic-button/no-rainbow
 */
(() => {
  const root = document.documentElement;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const switchTheme = $("theme").onclick;
  $("theme").onclick = () => {
    if (document.body.classList.contains("app") ||
        !document.startViewTransition || !prefs.motion || media.matches) return switchTheme();
    document.startViewTransition(switchTheme);
  };
  const owl = document.querySelector(".sleep");
  const showGuide = () => guide();
  owl.onclick = showGuide;
  owl.onkeydown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      showGuide();
    }
  };
  const updateA11y = () => label(owl, tr("Zozo · Guide", "Zozo · Cara pakai"));
  updateA11y();
  new MutationObserver(updateA11y).observe(root, { attributes: true, attributeFilter: ["lang"] });
})();
