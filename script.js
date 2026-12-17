// EverAfter Wedding Planner — practice project, sample data only.
const vendors = [
  { name: "Rosewood Garden Hall (Sample)", category: "venue", price: 450000, rating: 4.9, desc: "Outdoor lawn venue for up to 600 guests." },
  { name: "Lens & Light Studio (Sample)", category: "photography", price: 120000, rating: 4.8, desc: "Photo and cinematic video team." },
  { name: "Spice Route Catering (Sample)", category: "catering", price: 2500, rating: 4.7, desc: "Per-guest desi and continental menu." },
  { name: "Petal Works Decor (Sample)", category: "decor", price: 180000, rating: 4.9, desc: "Stage, floral and entrance styling." },
  { name: "City Beats DJ (Sample)", category: "music", price: 60000, rating: 4.6, desc: "DJ, sound and lighting setup." },
  { name: "Pearl Banquet (Sample)", category: "venue", price: 300000, rating: 4.5, desc: "Indoor hall for up to 350 guests." },
  { name: "Frame Story Films (Sample)", category: "photography", price: 85000, rating: 4.7, desc: "Same-day teaser and full film." },
  { name: "Golden Platter (Sample)", category: "catering", price: 3200, rating: 4.8, desc: "Premium per-guest menu with live counters." },
];

const grid = document.getElementById("vendorGrid");
const empty = document.getElementById("vendorEmpty");
const searchInput = document.getElementById("vendorSearch");
const categorySelect = document.getElementById("vendorCategory");
const sortSelect = document.getElementById("vendorSort");
const fmt = (n) => "PKR " + n.toLocaleString("en-PK");

function renderVendors() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  let list = vendors.filter((v) =>
    (cat === "all" || v.category === cat) &&
    (v.name + " " + v.category + " " + v.desc).toLowerCase().includes(q)
  );
  if (sortSelect.value === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") list = [...list].sort((a, b) => b.price - a.price);
  grid.innerHTML = list.map((v) => `
    <article class="card">
      <span class="tag">${v.category}</span>
      <h3>${v.name}</h3>
      <p>${v.desc}</p>
      <p class="price">${fmt(v.price)}${v.category === "catering" ? " / guest" : ""}</p>
      <p>★ ${v.rating} sample rating</p>
    </article>`).join("");
  empty.hidden = list.length > 0;
}
[searchInput, categorySelect, sortSelect].forEach((el) => el.addEventListener("input", renderVendors));
renderVendors();

// Budget calculator
const fields = ["guests", "perGuest", "venue", "media"].map((id) => document.getElementById(id));
function updateBudget() {
  const [guests, perGuest, venue, media] = fields.map((f) => Number(f.value));
  document.getElementById("guestsOut").textContent = guests;
  document.getElementById("perGuestOut").textContent = perGuest.toLocaleString("en-PK");
  document.getElementById("venueOut").textContent = venue.toLocaleString("en-PK");
  document.getElementById("mediaOut").textContent = media.toLocaleString("en-PK");
  const total = guests * perGuest + venue + media;
  document.getElementById("budgetTotal").textContent = fmt(total);
  document.getElementById("budgetNote").textContent =
    `Catering ${fmt(guests * perGuest)} + venue/decor ${fmt(venue)} + photo/music ${fmt(media)}. Sample estimate only.`;
}
fields.forEach((f) => f.addEventListener("input", updateBudget));
updateBudget();

// FAQ accordion
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    const open = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
});

// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

// Booking form validation
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const date = form.date.value;
  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");
  success.textContent = "";
  if (name.length < 2) { error.textContent = "Please enter your name."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { error.textContent = "Please enter a valid email address."; return; }
  if (!date || new Date(date) < new Date(new Date().toDateString())) { error.textContent = "Please choose a future wedding date."; return; }
  error.textContent = "";
  success.textContent = `Thanks ${name}! Your sample ${form.package.value} booking request for ${date} was received. (Practice form — nothing was sent.)`;
  form.reset();
});
