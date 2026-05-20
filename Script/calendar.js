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
const calendar = document.querySelector("[data-calendar]");
const monthTitle = document.querySelector("[data-current-month]");
const selectedDayTitle = document.querySelector("[data-selected-day]");
const presentTotal = document.querySelector("[data-present-total]");
const weekdays = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM", "DIM"];
const statuses = [
  { value: "153/156", tone: "good" },
  { value: "146/156", tone: "good" },
  { value: "126/156", tone: "mid" },
  { value: "142/156", tone: "good" },
  { value: "70/156", tone: "bad" },
  { value: "156/156", tone: "good" },
  { value: "150/156", tone: "good" }
];

const monthName = today.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
monthTitle.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

function updateSelectedDay(date, value) {
  selectedDayTitle.textContent = date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/^\w/, (letter) => letter.toUpperCase());
  presentTotal.textContent = value;
}

function addDay(date, className, value) {
  const day = document.createElement("article");
  const number = date.getDate();
  const status = value || statuses[number % statuses.length];
  day.className = className;
  day.dataset.search = `${number} ${date.toLocaleDateString("fr-FR", { weekday: "long", month: "long" })}`;
  day.innerHTML = `<b>${number}</b>${value === null ? "" : `<span class="${status.tone}">${status.value}</span>`}`;
  if (date.toDateString() === today.toDateString()) day.classList.add("active-day", "selected");
  if (value !== null) {
    day.addEventListener("click", () => {
      document.querySelectorAll(".day").forEach((item) => item.classList.remove("active-day", "selected"));
      day.classList.add("active-day", "selected");
      updateSelectedDay(date, status.value);
      notify("Journée mise à jour");
    });
  }
  calendar.appendChild(day);
}

function buildCalendar() {
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const previousMonthLastDay = new Date(year, month, 0).getDate();
  calendar.innerHTML = "";

  weekdays.forEach((label, index) => {
    const item = document.createElement("div");
    item.className = `weekday ${index > 4 ? "muted" : ""}`;
    item.textContent = label;
    calendar.appendChild(item);
  });

  for (let index = 0; index < startOffset; index += 1) {
    addDay(new Date(year, month - 1, previousMonthLastDay - startOffset + index + 1), "day off", null);
  }
  for (let number = 1; number <= lastDay.getDate(); number += 1) {
    const date = new Date(year, month, number);
    const weekend = date.getDay() === 0 || date.getDay() === 6;
    addDay(date, `day ${weekend ? "weekend" : ""}`, statuses[number % statuses.length]);
  }
}

buildCalendar();
updateSelectedDay(today, statuses[today.getDate() % statuses.length].value);

document.querySelectorAll(".calendar-area, .day-panel, .day").forEach((item, index) => {
  item.classList.add("reveal");
  setTimeout(() => item.classList.add("show"), 70 + index * 18);
});

document.querySelector(".search input")?.addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase();
  document.querySelectorAll(".day").forEach((day) => {
    day.classList.toggle("is-hidden", term && !day.dataset.search?.toLowerCase().includes(term));
  });
  document.querySelectorAll(".people article").forEach((person) => {
    person.classList.toggle("is-hidden", term && !person.textContent.toLowerCase().includes(term));
  });
});

document.querySelectorAll(".tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    notify(`${button.textContent.trim()} activé`);
  });
});

document.querySelector(".export")?.addEventListener("click", () => notify("Rapport journalier exporté"));
document.querySelectorAll(".top-icons i, .side-bottom a").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    notify("Notification ouverte");
  });
});
