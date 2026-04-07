const rackGrid = document.getElementById("rackGrid");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");
const otdLevels = document.getElementById("otdLevels");
const trendProof = document.getElementById("trendProof");

for (let i = 0; i < 42; i += 1) {
  const tile = document.createElement("div");
  tile.className = "tile";
  rackGrid.append(tile);
}

const designerModes = [
  {
    name: "Simple · The Essentialist",
    formula: "Tonal matching · High Doshic comfort · Minimal accessories",
  },
  {
    name: "Fashionable · The Trendsetter",
    formula: "Complementary palette · Third Piece rule · Stylized accents",
  },
  {
    name: "Start · The Icon",
    formula: "Avant-garde silhouette · 2026 Teal/Lava Falls · Structural accessories",
  },
];

designerModes.forEach((mode) => {
  const el = document.createElement("div");
  el.className = "otd-level";
  el.innerHTML = `<h3>${mode.name}</h3><p>${mode.formula}</p>`;
  otdLevels.append(el);
});

[
  "Street style proof 01 · editorial longline layer",
  "Street style proof 02 · tonal knit with sculptural third piece",
  "Street style proof 03 · bold teal contrast in urban setting",
].forEach((entry) => {
  const li = document.createElement("li");
  li.textContent = entry;
  trendProof.append(li);
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("is-active"));
    panels.forEach((panel) => panel.classList.remove("is-active"));
    tab.classList.add("is-active");
    document.getElementById(tab.dataset.tab).classList.add("is-active");
  });
});

document.getElementById("syncForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const url = document.getElementById("syncUrl").value;
  document.getElementById("syncFeedback").textContent = `Web-Sync queued for: ${url}`;
});

document.getElementById("manualForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const category = document.getElementById("category").value;
  const fit = document.getElementById("fit").value;
  const fabric = document.getElementById("fabric").value;
  const pattern = document.getElementById("pattern").value;
  document.getElementById("manualFeedback").textContent =
    `Visual Twin generated: ${category} · ${fit} · ${fabric} · ${pattern}`;
});

document.getElementById("buyNow").addEventListener("click", () => {
  document.getElementById("buyFeedback").textContent =
    "Headless checkout complete. Item added as Pending in wardrobe state machine.";
});

document.getElementById("startScan").addEventListener("click", () => {
  document.getElementById("ghostTutorial").scrollIntoView({ behavior: "smooth" });
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}
