const schedule = {
  times: [
    "06:00",
    "08:00",
    "10:00",
    "12:00",
    "14:00",
    "16:00",
    "18:00",
    "20:00",
    "22:00"
  ],
  activities: {
    lundi: [
      "Cardio",
      "Yoga",
      "Accès libre",
      "Fermé",
      "Accès libre",
      "Renforcement",
      "Cardio intense",
      "Accès libre",
      "Fermé"
    ],
    mardi: [
      "Accès libre",
      "Renforcement",
      "Accès libre",
      "Fermé",
      "Accès libre",
      "Yoga",
      "Rameur club",
      "Accès libre",
      "Fermé"
    ],
    mercredi: [
      "Cardio",
      "Accès libre",
      "Accès libre",
      "Fermé",
      "Accès libre",
      "Renforcement",
      "Étirement",
      "Accès libre",
      "Fermé"
    ],
    jeudi: [
      "Accès libre",
      "Yoga",
      "Accès libre",
      "Fermé",
      "Accès libre",
      "Cardio intense",
      "Boxe fitness",
      "Accès libre",
      "Fermé"
    ],
    vendredi: [
      "Cardio",
      "Renforcement",
      "Accès libre",
      "Fermé",
      "Accès libre",
      "Yoga",
      "Cardio",
      "Accès libre",
      "Fermé"
    ],
    samedi: [
      "Cours collectif",
      "Accès libre",
      "HIIT Training",
      "Pause déjeuner",
      "Accès libre",
      "Coaching perso",
      "Accès libre",
      "Accès libre",
      "Fermé"
    ],
    dimanche: [
      "Yoga matinal",
      "Accès libre",
      "Étirement",
      "Fermé",
      "Fermé",
      "Accès libre",
      "Accès libre",
      "Fermé",
      "Fermé"
    ]
  }
};

const equipments = [
  {
    id: "tapis",
    name: "Tapis de course",
    description: "Parfait pour les séances cardio et l'endurance.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1517964603305-73c7a0135d10?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "velo",
    name: "Vélo elliptique",
    description: "Entraînement complet pour brûler des calories.",
    price: 24.5,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "haltere",
    name: "Haltères modulables",
    description: "Charge ajustable pour renforcer tous les groupes musculaires.",
    price: 15.0,
    image: "https://images.unsplash.com/photo-1597466765990-64ad1c35dafc?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "rameur",
    name: "Rameur",
    description: "Travail complet du haut et du bas du corps.",
    price: 27.75,
    image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "banc",
    name: "Banc de musculation",
    description: "Banc réglable pour tous types d'exercices.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "kettlebell",
    name: "Kettlebells",
    description: "Entrainement fonctionnel et cardio intensif.",
    price: 22.5,
    image: "https://images.unsplash.com/photo-1590280524775-39f7ee4671ea?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "tirbouton",
    name: "Corde à sauter",
    description: "Cardio efficace et mobilité des chevilles.",
    price: 12.0,
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "tapis_yoga",
    name: "Tapis de yoga",
    description: "Confort et adhérence pour le yoga et pilates.",
    price: 18.5,
    image: "https://images.unsplash.com/photo-1544480503-992f1e9de868?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "cage",
    name: "Cage de musculation",
    description: "Structure complète pour squats et tractions.",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1583454110529-3a50a68014e6?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "poids",
    name: "Disques d'haltères",
    description: "Disques olympiques pour charge progressive.",
    price: 35.99,
    image: "https://images.unsplash.com/photo-1576678927484-cc907957dad8?auto=format&fit=crop&w=1200&q=80"
  }
];

const equipmentSection = document.getElementById("equipment");
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const paymentMethodSelect = document.getElementById("paymentMethod");
const checkoutBtn = document.getElementById("checkoutBtn");
const adminBtn = document.getElementById("adminBtn");
const adminOverlay = document.getElementById("adminOverlay");
const closeAdmin = document.getElementById("closeAdmin");
const equipmentSelect = document.getElementById("equipmentSelect");
const photoUrl = document.getElementById("photoUrl");
const priceInput = document.getElementById("priceInput");
const adminForm = document.getElementById("adminForm");
const signupForm = document.querySelector(".signup-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const goalSelect = document.getElementById("goal");
const memberCardContainer = document.getElementById("memberCardContainer");

function formatPrice(value) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function formatDate(date) {
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function buildMembershipNumber() {
  return `IGAF-${Math.floor(100000 + Math.random() * 900000)}`;
}

function renderMemberCard(member) {
  memberCardContainer.innerHTML = `
    <div class="member-card__header">
      <div>
        <span class="badge">Abonnée IGAF</span>
        <h3>Carte d'abonnement</h3>
      </div>
      <span class="member-status">Active</span>
    </div>
    <div class="member-card__body">
      <p><strong>Nom :</strong> ${member.fullname}</p>
      <p><strong>Email :</strong> ${member.email}</p>
      <p><strong>Objectif :</strong> ${member.goalLabel}</p>
      <div class="member-card__meta">
        <div>
          <strong>ID :</strong>
          <span>${member.membershipId}</span>
        </div>
        <div>
          <strong>Inscription :</strong>
          <span>${member.startDate}</span>
        </div>
        <div>
          <strong>Expiration :</strong>
          <span>${member.endDate}</span>
        </div>
      </div>
    </div>
    <div class="member-card__actions">
      <button id="downloadPdfBtn" class="btn primary">Télécharger en PDF</button>
    </div>
  `;
  memberCardContainer.classList.remove("hidden");
  memberCardContainer.scrollIntoView({ behavior: "smooth", block: "start" });
}

function printMemberCard() {
  if (!memberCardContainer.innerHTML.trim()) return;
  window.print();
}

memberCardContainer.addEventListener("click", (event) => {
  if (event.target.id === "downloadPdfBtn") {
    printMemberCard();
  }
});

function handleSignup(event) {
  event.preventDefault();
  const fullname = fullnameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const goal = goalSelect.value;
  const goalLabel = goalSelect.options[goalSelect.selectedIndex]?.text || "Objectif non défini";

  if (!fullname || !email || !password || !goal) {
    alert("Veuillez remplir tous les champs et choisir un objectif pour générer votre carte d'abonnée.");
    return;
  }

  const startDate = new Date();
  const endDate = new Date(startDate);
  endDate.setFullYear(endDate.getFullYear() + 1);

  const member = {
    fullname,
    email,
    goalLabel,
    membershipId: buildMembershipNumber(),
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };

  renderMemberCard(member);
  signupForm.reset();
}

signupForm.addEventListener("submit", handleSignup);


function renderSchedule() {
  const scheduleBody = document.getElementById("scheduleBody");
  const days = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  
  const rows = schedule.times.map((time, index) => {
    const cells = [time];
    days.forEach(day => {
      const activity = schedule.activities[day][index];
      cells.push(activity);
    });
    return cells;
  });
  
  scheduleBody.innerHTML = rows.map((row, rowIndex) => `
    <tr>
      <td class="schedule-time">${row[0]}</td>
      ${row.slice(1).map(activity => `
        <td>
          <div class="activity ${activity === "Fermé" ? "closed" : ""}">
            ${activity}
          </div>
        </td>
      `).join("")}
    </tr>
  `).join("");
}

function renderEquipments() {
  equipmentSection.innerHTML = equipments
    .map(
      (item) => `
      <article class="card" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" />
        <div class="card-content">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <p class="price">${formatPrice(item.price)}</p>
          <button class="btn add-to-cart" data-id="${item.id}">Ajouter au panier</button>
        </div>
      </article>
    `
    )
    .join("");
}

function populateAdminSelect() {
  equipmentSelect.innerHTML = equipments
    .map(
      (item) => `<option value="${item.id}">${item.name}</option>`
    )
    .join("");
  updateAdminForm();
}

function updateAdminForm() {
  const selectedId = equipmentSelect.value;
  const selected = equipments.find((item) => item.id === selectedId);
  if (!selected) return;
  photoUrl.value = selected.image;
  priceInput.value = selected.price;
}

function toggleAdmin(visible) {
  adminOverlay.classList.toggle("hidden", !visible);
}

adminBtn.addEventListener("click", () => toggleAdmin(true));
closeAdmin.addEventListener("click", () => toggleAdmin(false));
adminOverlay.addEventListener("click", (event) => {
  if (event.target === adminOverlay) toggleAdmin(false);
});
equipmentSelect.addEventListener("change", updateAdminForm);

adminForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedId = equipmentSelect.value;
  const selected = equipments.find((item) => item.id === selectedId);
  if (!selected) return;

  const newImage = photoUrl.value.trim();
  const newPrice = parseFloat(priceInput.value);
  if (newImage) selected.image = newImage;
  if (!Number.isNaN(newPrice) && newPrice >= 0) selected.price = newPrice;

  renderEquipments();
  alert(`Équipement "${selected.name}" mis à jour !`);
});

renderEquipments();
populateAdminSelect();
renderSchedule();

// --- Simple cart implementation (demo) ---
const cart = [];

function findEquipment(id) {
  return equipments.find((e) => e.id === id);
}

function addToCart(id) {
  const item = findEquipment(id);
  if (!item) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  updateCartUI();
}

function removeFromCart(id) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx >= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
  cartItemsContainer.innerHTML = cart.length
    ? cart
        .map(
          (i) => `
      <div class="cart-item">
        <div class="cart-item__meta">
          <strong>${i.name}</strong>
          <div>Quantité: ${i.qty}</div>
        </div>
        <div class="cart-item__price">
          <div>${formatPrice(i.price * i.qty)}</div>
          <button class="btn small remove-btn" data-id="${i.id}">Supprimer</button>
        </div>
      </div>
    `
        )
        .join("")
    : `<p>Votre panier est vide.</p>`;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartTotalEl.textContent = formatPrice(total);
}

// Event delegation for add-to-cart buttons
document.addEventListener("click", (e) => {
  const add = e.target.closest(".add-to-cart");
  if (add) {
    addToCart(add.dataset.id);
    return;
  }
  if (e.target.classList.contains("remove-btn")) {
    removeFromCart(e.target.dataset.id);
    return;
  }
});

cartBtn.addEventListener("click", () => cartOverlay.classList.toggle("hidden"));
closeCart.addEventListener("click", () => cartOverlay.classList.add("hidden"));

async function handleCheckout() {
  if (cart.length === 0) {
    alert("Le panier est vide.");
    return;
  }
  const paymentMethod = paymentMethodSelect.value;
  // For subscription support, user could pick a plan elsewhere — demo keeps product purchases here
  const body = { items: cart, paymentMethod, currency: "EUR" };
  try {
    const res = await fetch("/api/create-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (data.paymentUrl) {
      // redirect to provider checkout (demo)
      window.open(data.paymentUrl, "_blank");
      alert("Redirection vers la page de paiement (démo).");
    } else if (data.success) {
      alert("Paiement simulé réussi (démo). Merci !");
      cart.length = 0;
      updateCartUI();
      cartOverlay.classList.add("hidden");
    } else {
      alert("Erreur lors de la création du paiement (voir console).");
      console.log(data);
    }
  } catch (err) {
    console.error(err);
    alert("Erreur réseau lors du paiement.");
  }
}

checkoutBtn.addEventListener("click", handleCheckout);

// Initialize cart UI
updateCartUI();
