const COSMICPOULPE_URL = "https://cosmicpoulpe.fr/";
const BUTTON_ID = "cosmicpoulpe-setup-link";

function addCosmicPoulpeButton() {
  if (document.getElementById(BUTTON_ID)) return;

  const link = document.createElement("a");
  link.id = BUTTON_ID;
  link.href = COSMICPOULPE_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = COSMICPOULPE_URL;
  link.textContent = "CosmicPoulple.fr";
  link.setAttribute("aria-label", "Ouvrir CosmicPoulpe.fr");
  document.body.appendChild(link);
}

Hooks.once("ready", addCosmicPoulpeButton);

// Filet de securite pour les ecrans qui reconstruisent leur DOM.
const observer = new MutationObserver(() => addCosmicPoulpeButton());
observer.observe(document.documentElement, { childList: true, subtree: true });
