
/* =========================================
   TINA TRADITIONAL CLOTH
   Complete Storefront JavaScript
========================================= */

let tinaSupabase = null;

const TELEGRAM_USERNAME = "Tinaademe";

const COPY = {

  en: {
    home: "Home",
    shop: "Shop",
    about: "About Us",
    contact: "Contact",

    heroEyebrow: "ETHIOPIAN HERITAGE",
    heroTitle: "Tradition Woven Into Elegance",
    heroDescription: "Discover the beauty of Ethiopian traditional clothing, crafted with culture, elegance and love.",
    shopNow: "Shop Collection",

    collection: "OUR COLLECTION",
    collectionTitle: "Discover Our Collection",

    aboutEyebrow: "OUR STORY",
    aboutTitle: "Our Story",
    aboutDescription: "TINA Traditional Cloth celebrates Ethiopian culture through beautiful traditional clothing, carefully selected for elegance and quality.",
    aboutDescriptionTwo: "We bring tradition and modern elegance together to make every special moment beautiful.",

    contactEyebrow: "STAY CONNECTED",
    contactTitle: "Connect With Us",
    contactDescription: "Follow us and discover the beauty of Ethiopian traditional fashion.",

    rights: "All Rights Reserved.",
    footerContact: "Contact us on",

    all: "All",
    women: "Women",
    men: "Men",
    accessories: "Accessories",
    wedding: "Wedding",

    available: "Available",
    soldOut: "Sold Out",
    order: "Click to Order",

    viewPhoto: "View Product Photo",
    viewMore: "View More",
    viewLess: "View Less",

    noProducts: "No products available in this category yet.",
    loading: "Loading products...",
    loadError: "Unable to load products. Please try again later.",

    price: "Price",
    product: "Product",

    orderMessage: "Hello TINA Traditional Cloth! I would like to order this product:"
  },

  am: {
    home: "መነሻ",
    shop: "ሱቅ",
    about: "ስለ እኛ",
    contact: "ያግኙን",

    heroEyebrow: "የኢትዮጵያ ቅርስ",
    heroTitle: "ባህል ከውበት ጋር",
    heroDescription: "የኢትዮጵያን ባህላዊ ልብሶች ውበት፣ ባህል እና ፍቅር በተሞላበት መንገድ ያግኙ።",
    shopNow: "ስብስባችንን ይመልከቱ",

    collection: "የእኛ ስብስብ",
    collectionTitle: "ስብስባችንን ይመልከቱ",

    aboutEyebrow: "ስለ እኛ",
    aboutTitle: "ስለ እኛ",
    aboutDescription: "TINA Traditional Cloth የኢትዮጵያን ባህል በውብ ባህላዊ ልብሶች ያከብራል። ለውበትና ለጥራት በጥንቃቄ የተመረጡ ልብሶችን እናቀርባለን።",
    aboutDescriptionTwo: "ባህልን ከዘመናዊ ውበት ጋር በማጣመር ልዩ ጊዜዎችዎን ውብ እናደርጋለን።",

    contactEyebrow: "ከእኛ ጋር ይገናኙ",
    contactTitle: "ያግኙን",
    contactDescription: "ይከተሉን፤ የኢትዮጵያን ባህላዊ ፋሽን ውበት ይመልከቱ።",

    rights: "መብቱ የተጠበቀ ነው።",
    footerContact: "በዚህ ያግኙን፦",

    all: "ሁሉም",
    women: "የሴቶች",
    men: "የወንዶች",
    accessories: "መለዋወጫዎች",
    wedding: "የሰርግ",

    available: "ይገኛል",
    soldOut: "ተሽጧል",
    order: "ለማዘዝ ይጫኑ",

    viewPhoto: "የምርቱን ፎቶ ይመልከቱ",
    viewMore: "ተጨማሪ ይመልከቱ",
    viewLess: "ያነሰ ይመልከቱ",

    noProducts: "በዚህ ምድብ ውስጥ ምርቶች አሁን የሉም።",
    loading: "ምርቶች በመጫን ላይ...",
    loadError: "ምርቶችን ማምጣት አልተቻለም።",

    price: "ዋጋ",
    product: "ምርት",

    orderMessage: "ሰላም TINA Traditional Cloth! ይህንን ምርት ማዘዝ እፈልጋለሁ፦"
  }

};

let currentLanguage = "en";
let allProducts = [];
let currentFilter = "all";


/* =========================================
   INITIALIZE SUPABASE
========================================= */

function initializeSupabase() {

  if (!window.supabase) {
    console.error("Supabase library was not loaded.");
    return false;
  }

  if (
    !window.TINA_SUPABASE_URL ||
    !window.TINA_SUPABASE_PUBLISHABLE_KEY
  ) {
    console.error("Supabase configuration is missing.");
    return false;
  }

  tinaSupabase = window.supabase.createClient(
    window.TINA_SUPABASE_URL,
    window.TINA_SUPABASE_PUBLISHABLE_KEY
  );

  return true;
}


/* =========================================
   SAFE HTML
========================================= */

function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);

}


/* =========================================
   CATEGORY
========================================= */

function normalizeCategory(category) {

  const allowed = [
    "women",
    "men",
    "accessories",
    "wedding"
  ];

  const value = String(category || "women")
    .trim()
    .toLowerCase();

  return allowed.includes(value) ? value : "women";

}


/* =========================================
   LOAD PRODUCTS
========================================= */

async function loadProducts() {

  const productGrid = document.getElementById("productGrid");

  if (productGrid) {
    productGrid.innerHTML =
      `<p class="loading-message">${COPY[currentLanguage].loading}</p>`;
  }

  if (!tinaSupabase) {

    console.error("Supabase client is not initialized.");

    if (productGrid) {
      productGrid.textContent = COPY[currentLanguage].loadError;
    }

    return;
  }

  try {

    const { data, error } = await tinaSupabase
      .from("products")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    allProducts = (data || []).map(product => ({
      ...product,
      category: normalizeCategory(product.category)
    }));

    renderProducts();

  } catch (error) {

    console.error("TINA product loading error:", error);

    if (productGrid) {
      productGrid.textContent = COPY[currentLanguage].loadError;
    }

  }

}


/* =========================================
   RENDER PRODUCTS
========================================= */

function renderProducts() {

  const productGrid = document.getElementById("productGrid");

  if (!productGrid) return;

  const filteredProducts = currentFilter === "all"
    ? allProducts
    : allProducts.filter(product =>
        normalizeCategory(product.category) === currentFilter
      );

  if (filteredProducts.length === 0) {

    productGrid.innerHTML =
      `<p class="no-products">${COPY[currentLanguage].noProducts}</p>`;

    return;
  }

  productGrid.innerHTML = filteredProducts.map(product => {

    const name = currentLanguage === "am"
      ? (product.name_am || product.name_en)
      : (product.name_en || product.name_am);

    const description = currentLanguage === "am"
      ? (product.description_am || product.description_en || "")
      : (product.description_en || product.description_am || "");

    const price = Number(product.price || 0).toLocaleString("en-US");

    const available = product.available !== false;

    const imageUrl = product.image_url || "";

    const shortDescription = description.length > 90
      ? description.substring(0, 90) + "..."
      : description;

    const hasLongDescription = description.length > 90;

    const orderText = [
      COPY[currentLanguage].orderMessage,
      "",
      `${COPY[currentLanguage].product}: ${name || ""}`,
      `${COPY[currentLanguage].price}: ETB ${price}`,
      imageUrl
        ? `${COPY[currentLanguage].viewPhoto}: ${imageUrl}`
        : ""
    ].filter(Boolean).join("\n");

    const telegramLink =
      `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(orderText)}`;

    return `

      <article class="product-card">

        <div class="product-image-wrap">

          ${
            imageUrl
              ? `<img
                  class="product-image"
                  src="${escapeHTML(imageUrl)}"
                  alt="${escapeHTML(name || "TINA product")}"
                  loading="lazy"
                >`
              : `<div class="product-image-placeholder">TINA</div>`
          }

          <span class="product-status ${available ? "available" : "sold-out"}">
            ${available
              ? COPY[currentLanguage].available
              : COPY[currentLanguage].soldOut}
          </span>

        </div>

        <div class="product-info">

          <h3 class="product-name">
            ${escapeHTML(name || "")}
          </h3>

          <p class="product-description">

            <span class="description-short">
              ${escapeHTML(shortDescription)}
            </span>

            ${
              hasLongDescription
                ? `<span class="description-full" hidden>
                    ${escapeHTML(description)}
                  </span>

                  <button
                    class="view-more-button"
                    type="button"
                    aria-expanded="false"
                  >
                    ${COPY[currentLanguage].viewMore}
                  </button>`
                : ""
            }

          </p>

          <p class="product-price">
            ETB ${price}
          </p>

          ${
            available
              ? `<a
                  class="order-button"
                  href="${telegramLink}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ${COPY[currentLanguage].order}
                </a>`
              : `<button class="order-button" disabled>
                  ${COPY[currentLanguage].soldOut}
                </button>`
          }

        </div>

      </article>

    `;

  }).join("");

  setupViewMoreButtons();

}


/* =========================================
   VIEW MORE / VIEW LESS
========================================= */

function setupViewMoreButtons() {

  document.querySelectorAll(".view-more-button").forEach(button => {

    button.addEventListener("click", () => {

      const description = button.closest(".product-description");

      const shortText = description.querySelector(".description-short");
      const fullText = description.querySelector(".description-full");

      const expanded =
        button.getAttribute("aria-expanded") === "true";

      fullText.hidden = expanded;
      shortText.hidden = !expanded;

      button.setAttribute(
        "aria-expanded",
        expanded ? "false" : "true"
      );

      button.textContent = expanded
        ? COPY[currentLanguage].viewMore
        : COPY[currentLanguage].viewLess;

    });

  });

}


/* =========================================
   CATEGORY FILTERS
========================================= */

function setupProductFilters() {

  const filterButtons = document.querySelectorAll("[data-filter]");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      currentFilter = normalizeFilter(button.dataset.filter);

      filterButtons.forEach(item => {
        item.classList.toggle("active", item === button);
      });

      renderProducts();

    });

  });

}

function normalizeFilter(filter) {

  const allowed = [
    "all",
    "women",
    "men",
    "accessories",
    "wedding"
  ];

  return allowed.includes(filter) ? filter : "all";

}


/* =========================================
   LANGUAGE SWITCHING
========================================= */

function updateLanguage() {

  const words = COPY[currentLanguage];

  document.documentElement.lang = currentLanguage;

  /* Translate all normal website text */
  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (words[key] !== undefined) {
      element.textContent = words[key];
    }

  });

  /* Translate category buttons */
  document.querySelectorAll("[data-filter]").forEach(button => {

    const key = button.dataset.filter;

    if (words[key]) {
      button.textContent = words[key];
    }

  });

  /* Change language button label */
  const languageButton = document.getElementById("languageToggle");

  if (languageButton) {

    languageButton.textContent =
      currentLanguage === "en" ? "አማርኛ" : "English";

  }

  /* Re-render products in selected language */
  renderProducts();

}


function setupLanguageToggle() {

  const languageButton = document.getElementById("languageToggle");

  if (!languageButton) {
    console.error("Language button was not found.");
    return;
  }

  languageButton.addEventListener("click", () => {

    currentLanguage = currentLanguage === "en" ? "am" : "en";

    updateLanguage();

  });

}


/* =========================================
   MOBILE NAVIGATION
========================================= */

function setupMobileMenu() {

  const menuButton = document.getElementById("menuToggle");
  const navigation = document.getElementById("mainNav");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {

    navigation.classList.toggle("active");

    menuButton.setAttribute(
      "aria-expanded",
      navigation.classList.contains("active") ? "true" : "false"
    );

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("active");

      menuButton.setAttribute("aria-expanded", "false");

    });

  });

}


/* =========================================
   FOOTER YEAR
========================================= */

function setupFooterYear() {

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

}


/* =========================================
   START WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", async () => {

  setupProductFilters();
  setupLanguageToggle();
  setupMobileMenu();
  setupFooterYear();

  updateLanguage();

  if (initializeSupabase()) {
    await loadProducts();
  }

});
