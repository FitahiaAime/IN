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

document.querySelectorAll(".card, .page-head").forEach((item, index) => {
  item.classList.add("reveal");
  setTimeout(() => item.classList.add("show"), 80 + index * 70);
});

const rows = [...document.querySelectorAll(".member-table tbody tr")];
const search = document.querySelector(".search input");
let departmentFilter = "Tous";
let statusFilter = "Tous";
let page = 1;

function applyFilters() {
  const term = (search?.value || "").toLowerCase();
  rows.forEach((row) => {
    const text = row.textContent.toLowerCase();
    const matchSearch = text.includes(term);
    const matchDepartment = departmentFilter === "Tous" || text.includes(departmentFilter.toLowerCase());
    const matchStatus = statusFilter === "Tous" || text.includes(statusFilter.toLowerCase());
    row.classList.toggle("is-hidden", !(matchSearch && matchDepartment && matchStatus));
  });
}

search?.addEventListener("input", applyFilters);

const filterButtons = document.querySelectorAll(".filters button");
filterButtons[0]?.addEventListener("click", () => {
  const values = ["Tous", "Administration", "Ingénierie", "Design", "Marketing"];
  departmentFilter = values[(values.indexOf(departmentFilter) + 1) % values.length];
  filterButtons[0].innerHTML = `${departmentFilter === "Tous" ? "Tous les Départements" : departmentFilter} <i class="fa-solid fa-chevron-down"></i>`;
  applyFilters();
  notify(`Département: ${departmentFilter}`);
});

filterButtons[1]?.addEventListener("click", () => {
  const values = ["Tous", "Présent", "Absent", "Télétravail", "Congé"];
  statusFilter = values[(values.indexOf(statusFilter) + 1) % values.length];
  filterButtons[1].innerHTML = `${statusFilter === "Tous" ? "Tous les Statuts" : statusFilter} <i class="fa-solid fa-chevron-down"></i>`;
  applyFilters();
  notify(`Statut: ${statusFilter}`);
});

document.querySelector(".filters a")?.addEventListener("click", (event) => {
  event.preventDefault();
  departmentFilter = "Tous";
  statusFilter = "Tous";
  if (search) search.value = "";
  filterButtons[0].innerHTML = 'Tous les Départements <i class="fa-solid fa-chevron-down"></i>';
  filterButtons[1].innerHTML = 'Tous les Statuts <i class="fa-solid fa-chevron-down"></i>';
  applyFilters();
  notify("Filtres réinitialisés");
});

document.querySelector(".page-head button")?.addEventListener("click", () => {
  const tbody = document.querySelector(".member-table tbody");
  const tr = document.createElement("tr");
  tr.innerHTML = '<td><span class="avatar blue">NA</span><b>Nouveau Agent</b><small>nouveau@insti.fr</small></td><td>Assistant<br><small>Junior</small></td><td>Administration</td><td>0 / 22</td><td><mark class="ok">• Présent</mark></td><td><i class="fa-solid fa-ellipsis-vertical"></i></td>';
  tbody.prepend(tr);
  rows.unshift(tr);
  notify("Nouveau membre ajouté");
});

document.querySelectorAll(".member-table footer button").forEach((button) => {
  button.addEventListener("click", () => {
    const txt = button.textContent.trim();
    if (txt === "1" || txt === "2" || txt === "3") page = Number(txt);
    if (button.querySelector(".fa-chevron-left")) page = Math.max(1, page - 1);
    if (button.querySelector(".fa-chevron-right")) page = Math.min(3, page + 1);
    document.querySelectorAll(".member-table footer button").forEach((b) => b.classList.toggle("active-page", b.textContent.trim() === String(page)));
    notify(`Page ${page} affichée`);
  });
});

document.querySelectorAll(".top-icons i, .side-bottom a, .member-table tbody td:last-child").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    notify(item.closest("tr") ? "Menu d'actions du membre" : "Action ouverte");
  });
});
