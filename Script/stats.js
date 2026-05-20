const notify = (message) => {
  let zone = document.querySelector(".toast-zone");
  if (!zone) {
    zone = document.createElement("div");
    zone.className = "toast-zone";
    document.body.appendChild(zone);
    const style = document.createElement("style");
    style.textContent = ".toast-zone{position:fixed;right:22px;top:82px;z-index:50;display:grid;gap:10px}.toast{background:#0b3690;color:#fff;padding:12px 16px;border-radius:6px;box-shadow:0 10px 25px rgba(0,0,0,.18);font:500 12px Poppins,Arial}.is-hidden{display:none!important}.selected-filter{box-shadow:0 0 0 2px #0b3690 inset}";
    document.head.appendChild(style);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  zone.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
};

const today = new Date();
const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
const formatDate = (date) => date.toLocaleDateString("fr-FR");
document.querySelector("[data-date-start]").value = formatDate(startOfMonth);
document.querySelector("[data-date-end]").value = formatDate(today);

document.querySelectorAll(".card, .page-head").forEach((item, index) => {
  item.classList.add("reveal");
  setTimeout(() => item.classList.add("show"), 80 + index * 80);
});

document.querySelectorAll(".bar-chart b, .bar-chart i").forEach((bar, index) => {
  setTimeout(() => bar.classList.add("show"), 350 + index * 55);
});

const search = document.querySelector(".search input");
search?.addEventListener("input", () => {
  const term = search.value.toLowerCase();
  document.querySelectorAll(".hours tbody tr").forEach((row) => {
    row.classList.toggle("is-hidden", !row.textContent.toLowerCase().includes(term));
  });
});

document.querySelector(".page-head .light")?.addEventListener("click", (event) => {
  event.currentTarget.classList.toggle("selected-filter");
  document.querySelector(".report-form").scrollIntoView({ behavior: "smooth", block: "center" });
  notify("Filtres avancés affichés");
});

document.querySelector(".page-head button:not(.light)")?.addEventListener("click", () => {
  notify("Export PDF/CSV préparé");
});

document.querySelector(".report-form button")?.addEventListener("click", () => {
  const checked = [...document.querySelectorAll(".report-form input[type='checkbox']:checked")].length;
  notify(`Aperçu généré avec ${checked} sélection(s)`);
});

document.querySelectorAll(".report-form input[type='checkbox']").forEach((box) => {
  box.addEventListener("change", () => {
    box.closest("p").style.fontWeight = box.checked ? "700" : "400";
    notify("Sélection mise à jour");
  });
});

document.querySelectorAll(".table-head button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".table-head button").forEach((b) => b.classList.remove("selected-filter"));
    button.classList.add("selected-filter");
    notify(button.querySelector(".fa-list") ? "Vue liste activée" : "Vue grille activée");
  });
});

document.querySelector(".hours>a")?.addEventListener("click", (event) => {
  event.preventDefault();
  const tbody = document.querySelector(".hours tbody");
  const tr = document.createElement("tr");
  tr.innerHTML = '<td><span>AB</span>Alex Bernard</td><td>SUPPORT</td><td>144h</td><td>2h</td><td><b>146h</b></td><td><mark class="warn">17 / 22</mark></td>';
  tbody.appendChild(tr);
  notify("Plus de membres chargés");
});

document.querySelectorAll(".top-icons i, .side-bottom a").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    notify("Notification ouverte");
  });
});
