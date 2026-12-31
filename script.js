const WHATSAPP_NUMBER = "919529053873"; // Country code + number, digits only.
const DISCOUNT = 10;

// Edit these sample services and prices to match your real shop.
const products = [
  {name:"Google Business Profile Help", icon:"📍", price:99, description:"Help with business details, profile setup guidance and updates."},
  {name:"WEB Site on google ", icon:"📄", price:110, description:"A neat, professional resume for study or job applications."},
  {name:"Document Typing & Formatting", icon:"✍️", price:49, description:"Typed and neatly formatted letters, applications and documents."},
  {name:"PowerPoint Presentation", icon:"📊", price:99, description:"A clear presentation for a project, seminar or small business."},
  {name:"Excel Sheet Setup", icon:"📈", price:79, description:"Simple records, totals, attendance, marksheets or expense sheets."},
  {name:"Digital Business Poster", icon:"🎨", price:49, description:"A promotional poster for your shop, service or social media."}
];

const grid = document.getElementById("productGrid");
const nameModal = document.getElementById("nameModal");
const offerModal = document.getElementById("offerModal");
const nameInput = document.getElementById("customerName");
let customer = localStorage.getItem("creatorCustomerName") || "";
let offerTimer = null;

function money(value) { return "₹" + value; }
function showModal(el) { el.classList.add("show"); }
function hideModal(el) { el.classList.remove("show"); }

function updateWelcome() {
  document.getElementById("welcomeText").textContent = customer
    ? `Welcome, ${customer}! Your ${DISCOUNT}% offer is ready.`
    : "Welcome! Sign in with your name to see your offer.";
}
function promptForName() {
  nameInput.value = customer;
  showModal(nameModal);
  setTimeout(() => nameInput.focus(), 100);
}
function showOffer() {
  if (!customer) return;
  document.getElementById("offerGreeting").textContent =
    `Hi ${customer}, enjoy ${DISCOUNT}% off eligible services. Ask us to confirm your final discounted price.`;
  showModal(offerModal);
}
function scheduleOffer() {
  clearTimeout(offerTimer);
  if (customer) {
    // Show the offer a few seconds after the returning visitor opens the page.
    offerTimer = setTimeout(showOffer, 3500);
  }
}
function renderProducts() {
  grid.innerHTML = products.map((p, index) => {
    const discounted = Math.round(p.price * (100 - DISCOUNT)) / 100;
    return `<article class="product-card">
      <div class="product-icon" aria-hidden="true">${p.icon}</div>
      <h3>${p.name}</h3><p>${p.description}</p>
      <div class="product-bottom"><div><div class="price">${money(p.price)}</div>
      <small style="color:#8e95af;font-size:11px">Offer estimate: ${money(discounted)}</small></div>
      <button class="buy-btn" type="button" data-buy="${index}">Buy Now ↗</button></div>
    </article>`;
  }).join("");
}
function orderProduct(p) {
  const base = Number(p.price);
  const offerPrice = Math.round(base * (100 - DISCOUNT)) / 100;
  const message = `Hello Creator! I want to order: ${p.name}. Listed price: ${money(base)}. Estimated price after ${DISCOUNT}% offer: ${money(offerPrice)}. Customer name: ${customer || "Not provided"}. Please confirm the final price and details before I pay.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

document.getElementById("nameForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = nameInput.value.trim();
  if (!value) return;
  customer = value.slice(0, 40);
  localStorage.setItem("creatorCustomerName", customer);
  updateWelcome();
  hideModal(nameModal);
  // Give the visitor a few seconds to see the shop before the offer appears.
  offerTimer = setTimeout(showOffer, 2500);
});
document.getElementById("changeNameBtn").addEventListener("click", promptForName);
document.getElementById("stripSignIn").addEventListener("click", promptForName);
document.getElementById("closeNameModal").addEventListener("click", () => hideModal(nameModal));
document.getElementById("closeOfferModal").addEventListener("click", () => hideModal(offerModal));
document.getElementById("browseOffer").addEventListener("click", () => {
  hideModal(offerModal);
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
});
[nameModal, offerModal].forEach((modal) => modal.addEventListener("click", (event) => {
  if (event.target === modal) hideModal(modal);
}));
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-buy]");
  if (!button) return;
  orderProduct(products[Number(button.dataset.buy)]);
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
updateWelcome();
if (!customer) {
  // New visitor: ask for their name shortly after the page opens.
  setTimeout(promptForName, 900);
} else {
  scheduleOffer();
}
