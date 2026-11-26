const ROOMS = [
  {
    id: "maple-twin",
    name: "Maple Twin Room",
    type: "Shared Twin",
    price: 560,
    vibe: "Quiet Study",
    details: "2 beds • Shared bath • Dual study desks",
    matchNote: "1 spot left • Matched with Quiet Study students",
    accent: "#115e59"
  },
  {
    id: "cedar-suite",
    name: "Cedar 2-Bed Suite",
    type: "2-Bed Suite",
    price: 740,
    vibe: "Early Bird",
    details: "2 private bedrooms • Shared kitchenette",
    matchNote: "Roommate ready • Early Bird friendly",
    accent: "#eba034"
  },
  {
    id: "oak-studio",
    name: "Oak Private Studio",
    type: "Private Studio",
    price: 980,
    vibe: "Quiet Study",
    details: "Private bath • Mini kitchen • Balcony",
    matchNote: "Solo unit • Quiet floor",
    accent: "#0b3530"
  },
  {
    id: "birch-twin",
    name: "Birch Shared Twin",
    type: "Shared Twin",
    price: 590,
    vibe: "Social",
    details: "2 beds • Lounge access • High-speed Wi-Fi",
    matchNote: "1 spot left • Social floor",
    accent: "#115e59"
  },
  {
    id: "pine-suite",
    name: "Pine 2-Bed Suite",
    type: "2-Bed Suite",
    price: 780,
    vibe: "Night Owl",
    details: "2 private rooms • Sound-insulated walls",
    matchNote: "Roommate ready • Night Owl friendly",
    accent: "#eba034"
  },
  {
    id: "elm-studio",
    name: "Elm Loft Studio",
    type: "Private Studio",
    price: 1050,
    vibe: "Social",
    details: "Loft bed • Full desk • Near courtyard",
    matchNote: "Solo unit • Courtyard view",
    accent: "#0b3530"
  }
];

const ROOMMATES = [
  {
    id: "alex",
    name: "Alex Rivera",
    initials: "AR",
    major: "Computer Science • Sophomore",
    vibe: "Quiet Study",
    match: "94% match",
    habits: ["Quiet evenings", "Tidy", "No smoking"],
    bio: "Looking for a 2-Bed Suite or Twin near the engineering building."
  },
  {
    id: "priya",
    name: "Priya Nair",
    initials: "PN",
    major: "Architecture • Junior",
    vibe: "Night Owl",
    match: "91% match",
    habits: ["Late studio hours", "Coffee lover", "Chill"],
    bio: "Works late on design projects and respects shared space."
  },
  {
    id: "sam",
    name: "Sam Okafor",
    initials: "SO",
    major: "Biology • Freshman",
    vibe: "Early Bird",
    match: "89% match",
    habits: ["7am runner", "Meal preps", "Organized"],
    bio: "Morning person seeking an easygoing roommate for Maple Twin."
  },
  {
    id: "chloe",
    name: "Chloe Park",
    initials: "CP",
    major: "Economics • Junior",
    vibe: "Social",
    match: "88% match",
    habits: ["Weekend dinners", "Friendly", "Clean kitchen"],
    bio: "Loves cooking and hosting occasional study groups."
  },
  {
    id: "liam",
    name: "Liam Chen",
    initials: "LC",
    major: "Mathematics • Senior",
    vibe: "Quiet Study",
    match: "92% match",
    habits: ["Headphones on", "Minimalist", "Early sleeper"],
    bio: "Quiet senior looking for a calm semester near the library."
  },
  {
    id: "maya",
    name: "Maya Alvarez",
    initials: "MA",
    major: "Media Studies • Sophomore",
    vibe: "Social",
    match: "87% match",
    habits: ["Movie nights", "Plant parent", "Easygoing"],
    bio: "Looking to team up on a Cedar 2-Bed Suite this fall."
  }
];

const GALLERY_ITEMS = [
  { title: "Maple Twin Bedroom", category: "rooms", tall: true, tone: "#d8eae7" },
  { title: "24/7 Quiet Study Lounge", category: "common", tall: false, tone: "#f3ede0" },
  { title: "Campus Walk & Bike Path", category: "surroundings", tall: false, tone: "#e4efed" },
  { title: "Shared Student Kitchen", category: "common", tall: true, tone: "#e4efed" },
  { title: "Oak Private Studio", category: "rooms", tall: false, tone: "#f3ede0" },
  { title: "Courtyard Coffee Patio", category: "surroundings", tall: false, tone: "#d8eae7" }
];

function roomIllustration(accent) {
  return `
    <svg viewBox="0 0 320 170" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="170" fill="#e4efed"/>
      <rect x="28" y="34" width="264" height="106" rx="10" fill="#ffffff" stroke="#c8dad7" stroke-width="1.5"/>
      <rect x="46" y="54" width="100" height="58" rx="6" fill="#f3ede0"/>
      <rect x="56" y="88" width="80" height="14" rx="4" fill="${accent}" opacity="0.85"/>
      <rect x="166" y="54" width="104" height="16" rx="5" fill="#0b3530" opacity="0.14"/>
      <rect x="166" y="78" width="80" height="10" rx="5" fill="#0b3530" opacity="0.1"/>
      <circle cx="255" cy="112" r="10" fill="#eba034" opacity="0.85"/>
    </svg>
  `;
}

function galleryIllustration(title, tone) {
  return `
    <svg viewBox="0 0 320 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="flex: 1;">
      <rect width="320" height="200" fill="${tone}"/>
      <rect x="40" y="36" width="240" height="128" rx="12" fill="#ffffff" opacity="0.85" stroke="#c8dad7"/>
      <circle cx="105" cy="88" r="22" fill="#115e59" opacity="0.22"/>
      <rect x="145" y="74" width="105" height="14" rx="7" fill="#115e59" opacity="0.7"/>
      <rect x="145" y="98" width="75" height="10" rx="5" fill="#eba034" opacity="0.85"/>
    </svg>
  `;
}

function createRoomCard(room) {
  return `
    <article class="card">
      <div class="card-media">${roomIllustration(room.accent)}</div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${room.name}</h3>
          <span class="badge-amber">${room.type}</span>
        </div>
        <p class="card-meta">${room.details}</p>
        <p class="card-meta" style="color: var(--teal); font-weight: 500;">${room.matchNote}</p>
        <div class="card-footer">
          <div class="price">$${room.price}<span>/mo</span></div>
          <button class="btn btn-teal btn-sm" data-book-room="${room.name}">Book</button>
        </div>
      </div>
    </article>
  `;
}

function createRoommateCard(person) {
  const habitsHtml = person.habits.map((h) => `<span class="habit-tag">${h}</span>`).join("");
  return `
    <article class="card roommate-card">
      <div class="roommate-head">
        <div class="avatar">${person.initials}</div>
        <div style="flex: 1;">
          <div class="card-top">
            <h3 class="card-title">${person.name}</h3>
            <span class="badge-teal">${person.match}</span>
          </div>
          <div class="card-meta">${person.major}</div>
        </div>
      </div>
      <p class="card-meta">${person.bio}</p>
      <div class="tags-row">${habitsHtml}</div>
      <div class="card-footer">
        <span class="badge-amber">${person.vibe}</span>
        <button class="btn btn-outline btn-sm" data-match-person="${person.name}">Connect</button>
      </div>
    </article>
  `;
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initModal() {
  const backdrop = document.getElementById("actionModal");
  const closeBtn = document.getElementById("modalClose");
  const titleEl = document.getElementById("modalTitle");
  const subtitleEl = document.getElementById("modalSubtitle");
  const form = document.getElementById("modalForm");
  const statusEl = document.getElementById("modalStatus");
  if (!backdrop || !form) return;

  function openModal(title, subtitle) {
    titleEl.textContent = title;
    subtitleEl.textContent = subtitle;
    statusEl.textContent = "";
    form.reset();
    backdrop.classList.add("open");
  }

  function closeModal() {
    backdrop.classList.remove("open");
  }

  document.addEventListener("click", (e) => {
    const roomBtn = e.target.closest("[data-book-room]");
    if (roomBtn) {
      openModal(
        `Book ${roomBtn.dataset.bookRoom}`,
        "Submit your student details to reserve this room and start roommate matching."
      );
      return;
    }

    const matchBtn = e.target.closest("[data-match-person]");
    if (matchBtn) {
      openModal(
        `Connect with ${matchBtn.dataset.matchPerson}`,
        "Send a quick intro so we can pair you for a shared room or suite."
      );
    }
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("modalName").value.trim();
    statusEl.textContent = `Request sent! Thanks ${name || "there"} — our team will email you within 24 hours.`;
  });
}

function initHomePage() {
  const featuredRoomsGrid = document.getElementById("featuredRoomsGrid");
  const featuredRoommatesGrid = document.getElementById("featuredRoommatesGrid");
  const searchForm = document.getElementById("homeSearchForm");

  if (featuredRoomsGrid) {
    featuredRoomsGrid.innerHTML = ROOMS.slice(0, 3).map(createRoomCard).join("");
  }
  if (featuredRoommatesGrid) {
    featuredRoommatesGrid.innerHTML = ROOMMATES.slice(0, 3).map(createRoommateCard).join("");
  }
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const params = new URLSearchParams();
      const type = document.getElementById("homeRoomType").value;
      const vibe = document.getElementById("homeVibe").value;
      const moveIn = document.getElementById("homeMoveIn").value;
      if (type !== "all") params.set("type", type);
      if (vibe !== "all") params.set("vibe", vibe);
      if (moveIn) params.set("moveIn", moveIn);
      const query = params.toString();
      window.location.href = query ? `rooms.html?${query}` : "rooms.html";
    });
  }
}

function initRoomsPage() {
  const roomsGrid = document.getElementById("roomsGrid");
  const roommatesGrid = document.getElementById("roommatesGrid");
  const filterForm = document.getElementById("roomsFilterForm");
  const vibeSelect = document.getElementById("roommateVibeFilter");
  if (!roomsGrid) return;

  const params = new URLSearchParams(window.location.search);
  const typeEl = document.getElementById("filterType");
  const budgetEl = document.getElementById("filterBudget");
  const vibeEl = document.getElementById("filterVibe");
  const moveInEl = document.getElementById("filterMoveIn");

  if (params.get("type")) typeEl.value = params.get("type");
  if (params.get("vibe")) {
    vibeEl.value = params.get("vibe");
    if (vibeSelect) vibeSelect.value = params.get("vibe");
  }
  if (params.get("moveIn")) moveInEl.value = params.get("moveIn");

  function renderRooms() {
    const type = typeEl.value;
    const maxBudget = Number(budgetEl.value);
    const vibe = vibeEl.value;

    const filtered = ROOMS.filter((r) => {
      const matchType = type === "all" || r.type === type;
      const matchBudget = r.price <= maxBudget;
      const matchVibe = vibe === "all" || r.vibe === vibe;
      return matchType && matchBudget && matchVibe;
    });

    roomsGrid.innerHTML = filtered.length
      ? filtered.map(createRoomCard).join("")
      : `<div class="empty-state">No rooms match those filters. Try increasing your budget or selecting "All rooms".</div>`;
  }

  function renderRoommates() {
    if (!roommatesGrid) return;
    const vibe = vibeSelect ? vibeSelect.value : "all";
    const filtered = ROOMMATES.filter((p) => vibe === "all" || p.vibe === vibe);
    roommatesGrid.innerHTML = filtered.length
      ? filtered.map(createRoommateCard).join("")
      : `<div class="empty-state">No roommate profiles match that lifestyle yet.</div>`;
  }

  filterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    renderRooms();
    if (vibeSelect) {
      vibeSelect.value = vibeEl.value;
      renderRoommates();
    }
  });

  if (vibeSelect) {
    vibeSelect.addEventListener("change", renderRoommates);
  }

  renderRooms();
  renderRoommates();
}

function initGalleryPage() {
  const grid = document.getElementById("galleryGrid");
  const filters = document.getElementById("galleryFilters");
  if (!grid || !filters) return;

  function render(category) {
    const items = GALLERY_ITEMS.filter((item) => category === "all" || item.category === category);
    grid.innerHTML = items
      .map(
        (item) => `
        <div class="gallery-item ${item.tall && category === "all" ? "tall" : ""}">
          ${galleryIllustration(item.title, item.tone)}
          <div class="gallery-caption">${item.title}</div>
        </div>
      `
      )
      .join("");
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    filters.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.category);
  });

  render("all");
}

function initContactPage() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    status.textContent = `Message received! Thanks ${name || "there"}, we'll reply to your email shortly.`;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initModal();
  initHomePage();
  initRoomsPage();
  initGalleryPage();
  initContactPage();
});
