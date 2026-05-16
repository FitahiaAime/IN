const app = {
  notify(message) {
    let box = document.querySelector(".toast-zone");
    if (!box) {
      box = document.createElement("div");
      box.className = "toast-zone";
      document.body.appendChild(box);
      const style = document.createElement("style");
      style.textContent = ".toast-zone{position:fixed;right:22px;top:82px;z-index:50;display:grid;gap:10px}.toast{background:#0b3690;color:#fff;padding:12px 16px;border-radius:6px;box-shadow:0 10px 25px rgba(0,0,0,.18);font:500 12px Poppins,Arial}.is-hidden{display:none!important}.selected-filter{box-shadow:0 0 0 2px #0b3690 inset}";
      document.head.appendChild(style);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    box.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }
};

const today = new Date();
const longDate = today.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
document.querySelectorAll("[data-today-long]").forEach((item) => item.textContent = longDate);

document.querySelectorAll(".card, .page-head").forEach((item, index) => {
  item.classList.add("reveal");
  setTimeout(() => item.classList.add("show"), 90 + index * 80);
});

document.querySelectorAll(".line").forEach((bar, index) => {
  setTimeout(() => bar.classList.add("show"), 450 + index * 100);
});

document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    button.animate([{ transform: "scale(1)" }, { transform: "scale(.96)" }, { transform: "scale(1)" }], { duration: 180 });
  });
});

const searchInput = document.querySelector(".search input");
searchInput?.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  document.querySelectorAll(".table-card tbody tr").forEach((row) => {
    row.classList.toggle("is-hidden", !row.textContent.toLowerCase().includes(value));
  });
});

document.querySelector(".page-head button")?.addEventListener("click", () => {
  app.notify(`Rapport du ${longDate} exporté`);
});

document.querySelector(".table-head button")?.addEventListener("click", (event) => {
  event.currentTarget.classList.toggle("selected-filter");
  const onlyPresent = event.currentTarget.classList.contains("selected-filter");
  document.querySelectorAll(".table-card tbody tr").forEach((row) => {
    row.classList.toggle("is-hidden", onlyPresent && !row.textContent.includes("Présent"));
  });
  app.notify(onlyPresent ? "Filtre appliqué: présents seulement" : "Filtre supprimé");
});

document.querySelector(".alerts a")?.addEventListener("click", (event) => {
  event.preventDefault();
  app.notify("Journal complet mis à jour");
});

document.querySelectorAll(".table-card tbody td:last-child").forEach((item) => {
  item.addEventListener("click", () => app.notify("Menu d'actions du membre"));
});

document.querySelectorAll(".top-icons i, .side-bottom a").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    const label = item.textContent.trim() || item.className;
    app.notify(label.includes("bell") ? "3 notifications non lues" : "Action ouverte");
  });
});
