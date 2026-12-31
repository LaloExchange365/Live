const CATEGORIES = [
  "HOT", "Favorites", "Recent", "Slots",
  "Fish", "Live", "Sports", "E-Sports",
  "Poker", "Lottery"
];

const SAMPLE_GAMES = [
  { id: "aviator", title: "Aviator", provider: "Spribe", cat: "HOT" },
  { id: "high-flyer", title: "High Flyer", provider: "PP", cat: "HOT" },
  { id: "mines", title: "Mines", provider: "JILI", cat: "HOT" },
  { id: "wingo", title: "WinGo", provider: "LaloExchangelive", cat: "Lottery" },
  { id: "fortune-slot", title: "Fortune Slots", provider: "PG", cat: "Slots" },
  { id: "live-table", title: "Live Casino", provider: "EVO", cat: "Live" }
];

let activeCategory = "HOT";
let isRegisterMode = false;
let favorites = new Set(JSON.parse(localStorage.getItem("laloexchangelive_favs") || "[]"));

function updateGmt5Clock() {
  const el = document.getElementById("gmtClock");
  if (!el) return;
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(now);
  el.textContent = `${formatted} (GMT+5)`;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `cat-tile ${activeCategory === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderGames();
      document.getElementById("sidebar").classList.remove("open");
    });
    grid.appendChild(btn);
  });
}

function renderGames() {
  const grid = document.getElementById("lobbyGrid");
  const title = document.getElementById("sectionTitle");
  title.textContent = `${activeCategory.toUpperCase()} GAMES`;

  let list = SAMPLE_GAMES;
  if (activeCategory === "Favorites") {
    list = SAMPLE_GAMES.filter((g) => favorites.has(g.id));
  } else if (activeCategory !== "HOT") {
    list = SAMPLE_GAMES.filter((g) => g.cat === activeCategory);
  }

  grid.innerHTML = list.length
    ? list.map((g) => `
        <div class="game-card">
          <button class="fav-btn ${favorites.has(g.id) ? "active" : ""}" data-id="${g.id}">&#9733;</button>
          <div class="game-thumb">${g.title}</div>
          <div class="game-meta">
            <div class="game-title">${g.title}</div>
            <div class="game-provider">${g.provider}</div>
          </div>
        </div>
      `).join("")
    : `<p style="color:#9ca3af;font-size:13px;">No items in ${activeCategory} yet.</p>`;

  grid.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      localStorage.setItem("laloexchangelive_favs", JSON.stringify([...favorites]));
      renderGames();
    });
  });
}

function setAuthMode(register) {
  isRegisterMode = register;
  document.getElementById("modalTitle").textContent = register ? "Register" : "Login";
  document.getElementById("submitAuthBtn").textContent = register ? "Register" : "Login";
  document.getElementById("switchAuthModeBtn").textContent = register ? "Back to Login" : "Register now";
}

function openModal(register = false) {
  setAuthMode(register);
  document.getElementById("authModal").classList.add("open");
}

function closeModal() {
  document.getElementById("authModal").classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  updateGmt5Clock();
  setInterval(updateGmt5Clock, 1000);
  renderCategories();
  renderGames();

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("openLoginBtn").addEventListener("click", () => openModal(false));
  document.getElementById("openRegisterBtn").addEventListener("click", () => openModal(true));
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("switchAuthModeBtn").addEventListener("click", () => setAuthMode(!isRegisterMode));

  document.getElementById("togglePassBtn").addEventListener("click", () => {
    const inp = document.getElementById("passwordInput");
    inp.type = inp.type === "password" ? "text" : "password";
  });

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const rawPhone = document.getElementById("phoneInput").value.trim().replace(/^0+/, "");
    const fullPhone = `+92${rawPhone}`;
    alert(`${isRegisterMode ? "Register" : "Login"} submitted for ${fullPhone}`);
    closeModal();
  });

  document.getElementById("scrollTopBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
