const STOCK = 10;

const packages = {
  single: { qty: 1, unit: 199.99 },
  family: { qty: 3, unit: 180 },
  school: { qty: 15, unit: 160 }
};

const translations = {
  de: {
    navProduct: "Produkt",
    navOffers: "Angebote",
    navCheckout: "Checkout",
    eyebrow: "KI-Tauchbrille aus Deutschland",
    heroTitle: "Erkenne Fische und Korallen, ohne den Blick vom Riff zu nehmen.",
    heroText: "AquaVision blendet Artenhinweise direkt im Glas ein: Fischtypen, Korallenriffe, Distanzpunkte und ruhige Navigationssignale fuer sichere, neugierige Tauchgaenge.",
    chooseOffer: "Angebot waehlen",
    mockCheckout: "Checkout testen",
    stockLabel: "Lager",
    left: "verfuegbar",
    basedIn: "Firmensitz",
    nuremberg: "Nuernberg, Deutschland",
    madeIn: "Fertigung",
    shenzhen: "Shenzhen, China",
    hudFish: "Fisch-ID aktiv",
    hudCoral: "Korallen-Scan",
    featureOneTitle: "Arten-Erkennung",
    featureOneText: "KI erkennt typische Fischarten und Riffstrukturen und zeigt Hinweise als ruhige Overlays.",
    featureTwoTitle: "Unterwasser-HUD",
    featureTwoText: "Ein kontrastreiches Glasdisplay bleibt auch bei wechselndem Licht gut lesbar.",
    featureThreeTitle: "Fuer Teams skalierbar",
    featureThreeText: "Einzelkauf, Familienpaket oder Schulset mit automatischer Preisstaffel.",
    pricingEyebrow: "Angebote",
    pricingTitle: "Waehle die passende Tauchcrew-Groesse.",
    pricingText: "Der Lagerbestand ist auf 10 Einheiten gesetzt. Bei groesseren Mengen informieren wir dich direkt vor dem Checkout.",
    singleTag: "Einsteiger",
    singleTitle: "1 Brille",
    perGlass: "pro Brille",
    singleText: "Perfekt fuer einzelne Entdecker.",
    familyTag: "Familien",
    familyTitle: "3 Brillen",
    familyText: "Gemeinsam tauchen, gemeinsam lernen.",
    schoolTag: "Tauchschulen",
    schoolTitle: "15 Brillen",
    schoolText: "Fuer Kurse und gefuehrte Gruppen.",
    cartEyebrow: "Warenkorb",
    summaryTitle: "AquaVision Pro",
    summaryText: "KI-Tauchbrille mit Fisch- und Korallenriff-Erkennung.",
    quantity: "Menge",
    stockRemaining: "Verbleibender Bestand",
    unitPrice: "Stueckpreis",
    subtotal: "Zwischensumme",
    shipping: "Versand",
    free: "Kostenlos",
    total: "Gesamt",
    stepCustomer: "Kunde",
    stepPayment: "Zahlung",
    stepConfirm: "Bestaetigung",
    customerTitle: "Kundeninformationen",
    firstName: "Vorname",
    lastName: "Nachname",
    email: "E-Mail",
    deliveryAddress: "Lieferadresse",
    city: "Stadt",
    postal: "PLZ",
    sameBilling: "Rechnungsadresse entspricht der Lieferadresse",
    billingAddress: "Rechnungsadresse",
    paymentTitle: "Zahlungsinformationen",
    paymentHelp: "Mock-Zahlung: Nutze die Testkarte 4242 4242 4242 4242.",
    cardName: "Name auf der Karte",
    cardNumber: "Kartennummer",
    expiry: "Gueltig bis",
    confirmTitle: "Bestellung pruefen",
    confirmText: "Alles bereit. Dies ist ein Mock-Checkout, es wird keine Zahlung ausgeloest.",
    selectedUnits: "Ausgewaehlte Einheiten",
    confirmTotal: "Gesamtsumme",
    placeOrder: "Mock-Bestellung abschliessen",
    back: "Zurueck",
    continue: "Weiter",
    footerText: "Entwickelt in Nuernberg. Gefertigt in Shenzhen.",
    stockError: "Es sind nur 10 Einheiten auf Lager. Bitte reduziere die Menge.",
    stockOk: "Noch {count} Einheiten nach dieser Auswahl verfuegbar.",
    orderSuccess: "Danke. Deine Mock-Bestellung wurde bestaetigt."
  },
  en: {
    navProduct: "Product",
    navOffers: "Offers",
    navCheckout: "Checkout",
    eyebrow: "German AI scuba glasses",
    heroTitle: "Identify fish and coral without taking your eyes off the reef.",
    heroText: "AquaVision projects species hints directly on the glass: fish types, reef structures, distance points, and calm navigation signals for safer, more curious dives.",
    chooseOffer: "Choose offer",
    mockCheckout: "Try checkout",
    stockLabel: "Stock",
    left: "available",
    basedIn: "Based in",
    nuremberg: "Nuremberg, Germany",
    madeIn: "Manufacturing",
    shenzhen: "Shenzhen, China",
    hudFish: "Fish ID active",
    hudCoral: "Coral scan",
    featureOneTitle: "Species detection",
    featureOneText: "AI detects common fish types and reef structures, then shows quiet contextual overlays.",
    featureTwoTitle: "Underwater HUD",
    featureTwoText: "A high-contrast glass display stays readable as underwater light shifts.",
    featureThreeTitle: "Scales for teams",
    featureThreeText: "Buy one, a family pack, or a school set with automatic tier pricing.",
    pricingEyebrow: "Offers",
    pricingTitle: "Choose the right dive crew size.",
    pricingText: "Stock is set to 10 units. If a larger quantity is selected, the checkout warns you immediately.",
    singleTag: "Starter",
    singleTitle: "1 glass",
    perGlass: "per glass",
    singleText: "Perfect for solo explorers.",
    familyTag: "Families",
    familyTitle: "3 glasses",
    familyText: "Dive together, learn together.",
    schoolTag: "Scuba schools",
    schoolTitle: "15 glasses",
    schoolText: "For courses and guided groups.",
    cartEyebrow: "Cart",
    summaryTitle: "AquaVision Pro",
    summaryText: "AI scuba glasses with fish and coral reef detection.",
    quantity: "Quantity",
    stockRemaining: "Remaining stock",
    unitPrice: "Unit price",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free: "Free",
    total: "Total",
    stepCustomer: "Customer",
    stepPayment: "Payment",
    stepConfirm: "Confirm",
    customerTitle: "Customer information",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    deliveryAddress: "Delivery address",
    city: "City",
    postal: "Postal code",
    sameBilling: "Billing address is the same as delivery address",
    billingAddress: "Billing address",
    paymentTitle: "Payment information",
    paymentHelp: "Mock payment: use the test card 4242 4242 4242 4242.",
    cardName: "Name on card",
    cardNumber: "Card number",
    expiry: "Expiry",
    confirmTitle: "Review order",
    confirmText: "Ready to go. This is a mock checkout, so no payment will be charged.",
    selectedUnits: "Selected units",
    confirmTotal: "Total",
    placeOrder: "Place mock order",
    back: "Back",
    continue: "Continue",
    footerText: "Designed in Nuremberg. Manufactured in Shenzhen.",
    stockError: "Only 10 units are in stock. Please reduce the quantity.",
    stockOk: "{count} units will remain after this selection.",
    orderSuccess: "Thanks. Your mock order has been confirmed."
  }
};

const state = {
  lang: "de",
  step: 0,
  quantity: 1,
  unitPrice: 199.99
};

const formatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR"
});

const els = {
  html: document.documentElement,
  mainImage: document.querySelector("#mainImage"),
  quantity: document.querySelector("#quantity"),
  unitPrice: document.querySelector("#unitPrice"),
  subtotal: document.querySelector("#subtotal"),
  total: document.querySelector("#total"),
  stockText: document.querySelector("#stockText"),
  stockHero: document.querySelector("#stockHero"),
  stockMeter: document.querySelector("#stockMeter"),
  stockAlert: document.querySelector("#stockAlert"),
  nextStep: document.querySelector("#nextStep"),
  prevStep: document.querySelector("#prevStep"),
  confirmQty: document.querySelector("#confirmQty"),
  confirmTotal: document.querySelector("#confirmTotal"),
  orderSuccess: document.querySelector("#orderSuccess"),
  sameAddress: document.querySelector("#sameAddress"),
  billingField: document.querySelector(".billing-field"),
  cardNumber: document.querySelector("#cardNumber"),
  cardPreview: document.querySelector("#cardPreview"),
  form: document.querySelector("#checkoutForm")
};

function t(key, vars = {}) {
  let value = translations[state.lang][key] || key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, replacement);
  });
  return value;
}

function translatePage() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });
  const activeThumb = document.querySelector(".thumb.is-active");
  if (activeThumb) {
    els.mainImage.alt = activeThumb.dataset[state.lang === "de" ? "altDe" : "altEn"];
  }
  updateCart();
}

function setLanguage(lang) {
  state.lang = lang;
  translatePage();
}

function formatPrice(value) {
  return formatter.format(value);
}

function updateCart() {
  const remaining = STOCK - state.quantity;
  const subtotal = state.quantity * state.unitPrice;
  const hasStock = remaining >= 0;

  els.quantity.value = state.quantity;
  els.unitPrice.textContent = formatPrice(state.unitPrice);
  els.subtotal.textContent = formatPrice(subtotal);
  els.total.textContent = formatPrice(subtotal);
  els.confirmQty.textContent = state.quantity;
  els.confirmTotal.textContent = formatPrice(subtotal);
  els.stockHero.textContent = Math.max(0, remaining);
  els.stockText.textContent = `${Math.max(0, remaining)} / ${STOCK}`;
  els.stockMeter.value = Math.max(0, remaining);
  els.stockAlert.textContent = hasStock ? t("stockOk", { count: remaining }) : t("stockError");
  els.stockAlert.style.color = hasStock ? "var(--success)" : "var(--danger)";
  els.nextStep.disabled = !hasStock;
  document.querySelector("#placeOrder").disabled = !hasStock;
}

function selectPackage(packageName) {
  const selected = packages[packageName];
  state.quantity = selected.qty;
  state.unitPrice = selected.unit;
  document.querySelectorAll(".offer-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.package === packageName);
  });
  updateCart();
}

function inferUnitPrice(quantity) {
  if (quantity >= 15) return 160;
  if (quantity >= 3) return 180;
  return 199.99;
}

function setQuantity(quantity) {
  state.quantity = Math.max(1, Number.parseInt(quantity, 10) || 1);
  state.unitPrice = inferUnitPrice(state.quantity);
  document.querySelectorAll(".offer-card").forEach((card) => {
    card.classList.remove("is-selected");
  });
  updateCart();
}

function showStep(step) {
  state.step = Math.max(0, Math.min(2, step));
  document.querySelectorAll(".checkout-page").forEach((page, index) => {
    page.classList.toggle("is-active", index === state.step);
  });
  document.querySelectorAll(".step").forEach((button, index) => {
    button.classList.toggle("is-active", index === state.step);
  });
  els.prevStep.style.visibility = state.step === 0 ? "hidden" : "visible";
  els.nextStep.style.display = state.step === 2 ? "none" : "inline-flex";
}

function currentPageIsValid() {
  const page = document.querySelector(`.checkout-page[data-page="${state.step}"]`);
  const fields = Array.from(page.querySelectorAll("input[required]"));
  return fields.every((field) => field.reportValidity());
}

function updateCardPreview() {
  const digits = els.cardNumber.value.replace(/\D/g, "");
  const padded = `${digits}................`.slice(0, 16);
  els.cardPreview.textContent = `${padded.slice(0, 4)} •••• •••• ${padded.slice(12, 16)}`;
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

document.querySelector("#themeToggle").addEventListener("click", () => {
  const nextTheme = els.html.dataset.theme === "dark" ? "light" : "dark";
  els.html.dataset.theme = nextTheme;
  localStorage.setItem("aquavision-theme", nextTheme);
});

document.querySelectorAll(".thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    document.querySelectorAll(".thumb").forEach((item) => item.classList.remove("is-active"));
    thumb.classList.add("is-active");
    els.mainImage.style.opacity = "0";
    window.setTimeout(() => {
      els.mainImage.src = thumb.dataset.image;
      els.mainImage.alt = thumb.dataset[state.lang === "de" ? "altDe" : "altEn"];
      els.mainImage.style.opacity = "1";
    }, 160);
  });
});

document.querySelectorAll(".offer-card").forEach((card) => {
  card.addEventListener("click", () => {
    selectPackage(card.dataset.package);
    document.querySelector("#checkout").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector("#decreaseQty").addEventListener("click", () => setQuantity(state.quantity - 1));
document.querySelector("#increaseQty").addEventListener("click", () => setQuantity(state.quantity + 1));
els.quantity.addEventListener("input", () => setQuantity(els.quantity.value));

document.querySelectorAll(".step").forEach((button) => {
  button.addEventListener("click", () => {
    const requested = Number(button.dataset.step);
    if (requested <= state.step || currentPageIsValid()) {
      showStep(requested);
    }
  });
});

els.nextStep.addEventListener("click", () => {
  if (currentPageIsValid()) showStep(state.step + 1);
});

els.prevStep.addEventListener("click", () => showStep(state.step - 1));

els.sameAddress.addEventListener("change", () => {
  els.billingField.classList.toggle("is-hidden", els.sameAddress.checked);
  els.billingField.querySelector("input").required = !els.sameAddress.checked;
});

els.cardNumber.addEventListener("input", updateCardPreview);

document.querySelector("#placeOrder").addEventListener("click", () => {
  if (!currentPageIsValid()) return;
  els.orderSuccess.textContent = t("orderSuccess");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

const savedTheme = localStorage.getItem("aquavision-theme");
if (savedTheme) {
  els.html.dataset.theme = savedTheme;
}

showStep(0);
translatePage();
updateCardPreview();
