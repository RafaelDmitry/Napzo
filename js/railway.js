/*
 * Interaction references from 21st.dev. Native CSS and JS implementations.
 * Segmented Control · Théo Balick · https://21st.dev/@balick/components/segmented-control
 * Horizontal Theme Wipe Toggle · Arunachalam · https://21st.dev/@arunachalam/components/theme-wipe-toggle
 * Magic Button (no rainbow) · Lucas Bassetti · https://21st.dev/@lucasbassetti/components/magic-button/no-rainbow
 */
(() => {
  const root = document.documentElement;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const choose = (value) => {
    root.dataset.design = value;
    document.querySelectorAll("[data-version]").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.version === value));
    });
    if (value === "rail") {
      document.querySelector(".zozo.sleep").setAttribute("role","button");
      document.querySelector(".zozo.sleep").tabIndex = 0;
    } else {
      document.querySelector(".zozo.sleep").setAttribute("role","img");
      document.querySelector(".zozo.sleep").removeAttribute("tabindex");
    }
    const url = new URL(location.href);
    url.searchParams.set("design", value);
    try { history.replaceState(null, "", url); } catch {}
  };
  choose(new URLSearchParams(location.search).get("design")==="original"?"original":"rail");
  document.querySelectorAll("[data-version]").forEach(b => b.onclick=()=>choose(b.dataset.version));
  const switchTheme = $("theme").onclick;
  $("theme").onclick = () => {
    if (root.dataset.design === "original" || document.body.classList.contains("app") ||
        !document.startViewTransition || !prefs.motion || media.matches) return switchTheme();
    document.startViewTransition(switchTheme);
  };
  const owl = document.querySelector(".sleep");
  const showGuide = () => { if(root.dataset.design==="rail") guide(); };
  owl.onclick = showGuide;
  owl.onkeydown = e => {
    if(e.key === "Enter" || e.key === " ") {e.preventDefault(); showGuide();}
  };
  const updateA11y = () => {
    const isRail = root.dataset.design === "rail";
    label(owl,isRail ? tr("Zozo · Guide","Zozo · Cara pakai") : "Zozo");
    $("compare").setAttribute("aria-label",tr("Compare designs","Bandingkan desain"));
    $("classic").title = tr("Original landing page", "Halaman awal v0.3");
    $("railway").title = tr("Railway experiment", "Eksperimen Railway");
  };
  updateA11y();
  new MutationObserver(updateA11y).observe(root, {attributes:true,attributeFilter:["data-design","lang"]});
})();
