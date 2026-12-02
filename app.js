import { auth, db, isFirebaseConfigured } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  collection,
  doc,
  setDoc,
  addDoc,
  getDocs,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const DEFAULT_ROOMS = [
  {
    id: "maple-twin",
    name: "Maple Twin Room",
    type: "Shared Twin",
    price: 560,
    vibe: "Quiet Study",
    details: "2 beds • Shared bath • Dual study desks",
    matchNote: "1 spot left • Matched with Quiet Study students",
    image: "images/room-twin.jpg"
  },
  {
    id: "cedar-suite",
    name: "Cedar 2-Bed Suite",
    type: "2-Bed Suite",
    price: 740,
    vibe: "Early Bird",
    details: "2 private bedrooms • Shared kitchenette",
    matchNote: "Roommate ready • Early Bird friendly",
    image: "images/room-suite.jpg"
  },
  {
    id: "oak-studio",
    name: "Oak Private Studio",
    type: "Private Studio",
    price: 980,
    vibe: "Quiet Study",
    details: "Private bath • Mini kitchen • Balcony",
    matchNote: "Solo unit • Quiet floor",
    image: "images/room-studio.jpg"
  },
  {
    id: "birch-twin",
    name: "Birch Shared Twin",
    type: "Shared Twin",
    price: 590,
    vibe: "Social",
    details: "2 beds • Lounge access • High-speed Wi-Fi",
    matchNote: "1 spot left • Social floor",
    image: "images/room-twin.jpg"
  },
  {
    id: "pine-suite",
    name: "Pine 2-Bed Suite",
    type: "2-Bed Suite",
    price: 780,
    vibe: "Night Owl",
    details: "2 private rooms • Sound-insulated walls",
    matchNote: "Roommate ready • Night Owl friendly",
    image: "images/room-suite.jpg"
  },
  {
    id: "elm-studio",
    name: "Elm Loft Studio",
    type: "Private Studio",
    price: 1050,
    vibe: "Social",
    details: "Loft bed • Full desk • Near courtyard",
    matchNote: "Solo unit • Courtyard view",
    image: "images/room-studio.jpg"
  }
];

const DEFAULT_ROOMMATES = [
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
  { title: "Maple Twin Bedroom", category: "rooms", tall: true, image: "images/room-twin.jpg" },
  { title: "24/7 Quiet Study Lounge", category: "common", tall: false, image: "images/common-lounge.jpg" },
  { title: "Campus Walk & Courtyard", category: "surroundings", tall: false, image: "images/campus-walk.jpg" },
  { title: "Cedar 2-Bed Living Area", category: "common", tall: true, image: "images/room-suite.jpg" },
  { title: "Oak Private Studio", category: "rooms", tall: false, image: "images/room-studio.jpg" },
  { title: "University Library & Grounds", category: "surroundings", tall: false, image: "images/campus-walk.jpg" }
];

let roomsData = [...DEFAULT_ROOMS];
let roommatesData = [...DEFAULT_ROOMMATES];
let currentUser = null;
let pendingAction = { type: "booking", target: "" };

function createRoomCard(room) {
  return `
    <article class="card">
      <div class="card-media">
        <img src="${room.image}" alt="${room.name}" loading="lazy" />
      </div>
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
  const habitsHtml = (person.habits || []).map((h) => `<span class="habit-tag">${h}</span>`).join("");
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

async function loadFromFirestore() {
  if (!isFirebaseConfigured() || !db) return;
  try {
    const roomsSnap = await getDocs(collection(db, "rooms"));
    if (!roomsSnap.empty) {
      roomsData = roomsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
    const roommatesSnap = await getDocs(collection(db, "roommates"));
    if (!roommatesSnap.empty) {
      roommatesData = roommatesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
  } catch (err) {
    console.warn("Using built-in data (Firestore read skipped):", err.message);
  }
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

function initAuthUI() {
  const authArea = document.getElementById("authArea");
  const authModal = document.getElementById("authModal");
  const authClose = document.getElementById("authClose");
  const authForm = document.getElementById("authForm");
  const authStatus = document.getElementById("authStatus");
  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");
  const signupFields = document.getElementById("signupFields");
  const authSubmitBtn = document.getElementById("authSubmitBtn");

  if (!authArea || !authModal || !authForm) return;

  let mode = "login";

  function setMode(nextMode) {
    mode = nextMode;
    tabLogin.classList.toggle("active", mode === "login");
    tabSignup.classList.toggle("active", mode === "signup");
    signupFields.style.display = mode === "signup" ? "flex" : "none";
    authSubmitBtn.textContent = mode === "login" ? "Sign in" : "Create account";
    authStatus.textContent = "";
  }

  function renderAuthHeader(user) {
    if (user) {
      const label = user.displayName || user.email;
      authArea.innerHTML = `
        <span class="auth-user-badge" title="${user.email}">${label}</span>
        <button type="button" class="btn btn-outline btn-sm" id="signOutBtn">Sign out</button>
      `;
      document.getElementById("signOutBtn").addEventListener("click", async () => {
        if (auth) await signOut(auth);
      });
    } else {
      authArea.innerHTML = `<button type="button" class="btn btn-outline btn-sm" id="openAuthBtn">Sign in</button>`;
      document.getElementById("openAuthBtn").addEventListener("click", () => {
        authStatus.textContent = isFirebaseConfigured()
          ? ""
          : "Firebase not configured yet — add your project keys in firebase-config.js.";
        authModal.classList.add("open");
      });
    }
  }

  tabLogin.addEventListener("click", () => setMode("login"));
  tabSignup.addEventListener("click", () => setMode("signup"));
  authClose.addEventListener("click", () => authModal.classList.remove("open"));
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) authModal.classList.remove("open");
  });

  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isFirebaseConfigured() || !auth) {
      authStatus.textContent = "Add your Firebase keys in firebase-config.js to enable login.";
      return;
    }

    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const fullName = document.getElementById("authName").value.trim();
    const vibe = document.getElementById("authVibe").value;

    authStatus.textContent = "Please wait...";

    try {
      if (mode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (fullName) {
          await updateProfile(cred.user, { displayName: fullName });
        }
        await setDoc(doc(db, "users", cred.user.uid), {
          name: fullName || email.split("@")[0],
          email,
          vibe,
          createdAt: serverTimestamp()
        });
        authStatus.textContent = "Account created and signed in!";
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        authStatus.textContent = "Signed in!";
      }
      setTimeout(() => authModal.classList.remove("open"), 600);
    } catch (err) {
      authStatus.textContent = err.message.replace("Firebase: ", "");
    }
  });

  if (isFirebaseConfigured() && auth) {
    onAuthStateChanged(auth, (user) => {
      currentUser = user;
      renderAuthHeader(user);
    });
  } else {
    renderAuthHeader(null);
  }
}

function initActionModal() {
  const backdrop = document.getElementById("actionModal");
  const closeBtn = document.getElementById("modalClose");
  const titleEl = document.getElementById("modalTitle");
  const subtitleEl = document.getElementById("modalSubtitle");
  const form = document.getElementById("modalForm");
  const statusEl = document.getElementById("modalStatus");
  if (!backdrop || !form) return;

  function openModal(title, subtitle, actionType, targetName) {
    pendingAction = { type: actionType, target: targetName };
    titleEl.textContent = title;
    subtitleEl.textContent = subtitle;
    statusEl.textContent = "";
    form.reset();
    if (currentUser) {
      document.getElementById("modalName").value = currentUser.displayName || "";
      document.getElementById("modalEmail").value = currentUser.email || "";
    }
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
        "Submit your student details to reserve this room and start roommate matching.",
        "bookings",
        roomBtn.dataset.bookRoom
      );
      return;
    }

    const matchBtn = e.target.closest("[data-match-person]");
    if (matchBtn) {
      openModal(
        `Connect with ${matchBtn.dataset.matchPerson}`,
        "Send a quick intro so we can pair you for a shared room or suite.",
        "roommate_requests",
        matchBtn.dataset.matchPerson
      );
    }
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("modalName").value.trim();
    const email = document.getElementById("modalEmail").value.trim();
    const note = document.getElementById("modalNote").value.trim();

    if (isFirebaseConfigured() && db) {
      statusEl.textContent = "Saving to Firebase...";
      try {
        await addDoc(collection(db, pendingAction.type), {
          target: pendingAction.target,
          name,
          email,
          note,
          userId: currentUser ? currentUser.uid : null,
          createdAt: serverTimestamp()
        });
        statusEl.textContent = `Saved to Firebase! Thanks ${name} — our team will email you within 24 hours.`;
        return;
      } catch (err) {
        statusEl.textContent = `Could not save to Firestore: ${err.message}`;
        return;
      }
    }

    statusEl.textContent = `Request sent (demo mode)! Thanks ${name || "there"} — add keys in firebase-config.js to save to Firestore.`;
  });
}

function initHomePage() {
  const featuredRoomsGrid = document.getElementById("featuredRoomsGrid");
  const featuredRoommatesGrid = document.getElementById("featuredRoommatesGrid");
  const searchForm = document.getElementById("homeSearchForm");

  if (featuredRoomsGrid) {
    featuredRoomsGrid.innerHTML = roomsData.slice(0, 3).map(createRoomCard).join("");
  }
  if (featuredRoommatesGrid) {
    featuredRoommatesGrid.innerHTML = roommatesData.slice(0, 3).map(createRoommateCard).join("");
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

    const filtered = roomsData.filter((r) => {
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
    const filtered = roommatesData.filter((p) => vibe === "all" || p.vibe === vibe);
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
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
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

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (isFirebaseConfigured() && db) {
      status.textContent = "Sending message...";
      try {
        await addDoc(collection(db, "messages"), {
          name,
          email,
          subject,
          message,
          userId: currentUser ? currentUser.uid : null,
          createdAt: serverTimestamp()
        });
        status.textContent = `Message saved to Firebase! Thanks ${name || "there"}, we'll reply shortly.`;
        form.reset();
        return;
      } catch (err) {
        status.textContent = `Could not send message: ${err.message}`;
        return;
      }
    }

    status.textContent = `Message received (demo mode)! Thanks ${name || "there"}, we'll reply to your email shortly.`;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initMobileMenu();
  initAuthUI();
  initActionModal();
  await loadFromFirestore();
  initHomePage();
  initRoomsPage();
  initGalleryPage();
  initContactPage();
});
