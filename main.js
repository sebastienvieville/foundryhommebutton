const COSMICPOULPE_URL = "https://cosmicpoulpe.fr";
const BUTTON_ID = "cosmicpoulpe-setup-link";

function addCosmicPoulpeButton() {
  if (document.getElementById(BUTTON_ID)) return;

  const candidates = [...document.querySelectorAll("body *")];
  const versionElement = candidates.find((el) => {
    if (el.children.length) return false;
    return /Version\s+14\s+Build\s+\d+/i.test(el.textContent?.trim() ?? "");
  });

  if (!versionElement) return;

  const wrapper = document.createElement("div");
  wrapper.id = BUTTON_ID;

  const link = document.createElement("a");
  link.href = COSMICPOULPE_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "CosmicPoulpe.fr";
  link.title = "Ouvrir CosmicPoulpe.fr";

  wrapper.appendChild(link);
  versionElement.insertAdjacentElement("afterend", wrapper);
}

Hooks.on("renderApplicationV2", () => addCosmicPoulpeButton());
Hooks.on("ready", () => {
  addCosmicPoulpeButton();

  const observer = new MutationObserver(() => addCosmicPoulpeButton());
  observer.observe(document.body, { childList: true, subtree: true });
});
