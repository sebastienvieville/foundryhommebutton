const URL_SITE = "https://cosmicpoulpe.fr";

Hooks.on("renderSettings", (app, html) => {
  const root = html instanceof HTMLElement ? html : (html?.[0] ?? app.element);
  if (!root || root.querySelector(".cosmicpoulpe-link")) return;

  const wrap = document.createElement("div");
  wrap.className = "cosmicpoulpe-wrap";

  const link = document.createElement("a");
  link.className = "cosmicpoulpe-link";
  link.href = URL_SITE;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "[ 🐙 CosmicPoulpe.fr ]";
  wrap.append(link);

  // Placement : juste après la ligne de version, sinon en bas de la section d'infos
  const version = root.querySelector(".info .version, li.version, .version");
  if (version) version.after(wrap);
  else (root.querySelector("section.info") ?? root).append(wrap);
});
