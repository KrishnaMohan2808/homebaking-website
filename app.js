/* ===== Sweet Crumbs by Anu — Main JavaScript ===== */

// ==================== CAKE DATA ====================
const cakes = [
  {
    id: 1,
    name: "Chocolate Truffle Cake",
    price: "₹900 – ₹2,500",
    category: "birthday",
    image: "images/chocolate-cake.png",
    description: "Rich, decadent chocolate cake layered with silky ganache and topped with chocolate shavings.",
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Classic Birthday Cake",
    price: "₹800 – ₹2,000",
    category: "birthday",
    image: "images/birthday-cake.png",
    description: "Colorful buttercream rosettes with sprinkles — perfect for making birthdays extra special!",
    badge: ""
  },
  {
    id: 3,
    name: "Elegant Wedding Cake",
    price: "₹3,500 – ₹12,000",
    category: "wedding",
    image: "images/wedding-cake.png",
    description: "A stunning three-tier masterpiece with fondant flowers, gold leaf, and pearl details.",
    badge: "Premium"
  },
  {
    id: 4,
    name: "Assorted Cupcakes (6 pcs)",
    price: "₹450 – ₹800",
    category: "cupcakes",
    image: "images/cupcakes.png",
    description: "Beautifully swirled buttercream cupcakes in assorted flavors — perfect for parties!",
    badge: ""
  },
  {
    id: 5,
    name: "Red Velvet Dream",
    price: "₹1,000 – ₹2,800",
    category: "anniversary",
    image: "images/hero-cake.png",
    description: "Classic red velvet layers with cream cheese frosting — romantic and irresistible.",
    badge: "Popular"
  },
  {
    id: 6,
    name: "Butterscotch Bliss",
    price: "₹750 – ₹2,000",
    category: "birthday",
    image: "images/birthday-cake.png",
    description: "Moist butterscotch sponge with caramel crunch and whipped cream frosting.",
    badge: ""
  },
  {
    id: 7,
    name: "White Floral Wedding Cake",
    price: "₹4,000 – ₹15,000",
    category: "wedding",
    image: "images/wedding-cake.png",
    description: "Elegant white-on-white design with sugar flowers and satin ribbon — timeless beauty.",
    badge: "Premium"
  },
  {
    id: 8,
    name: "Custom Photo Cake",
    price: "₹1,200 – ₹3,000",
    category: "custom",
    image: "images/hero-cake.png",
    description: "Your favorite photo printed on a delicious cake — perfect for any celebration!",
    badge: "Custom"
  },
  {
    id: 9,
    name: "Mini Cupcake Tower (12 pcs)",
    price: "₹800 – ₹1,400",
    category: "cupcakes",
    image: "images/cupcakes.png",
    description: "A tower of mini cupcakes with assorted flavors and decorations — great for events.",
    badge: ""
  },
  {
    id: 10,
    name: "Golden Anniversary Cake",
    price: "₹1,500 – ₹4,000",
    category: "anniversary",
    image: "images/chocolate-cake.png",
    description: "Rich chocolate layers with gold accents and fresh roses — celebrate love in style.",
    badge: ""
  },
  {
    id: 11,
    name: "Fondant Theme Cake",
    price: "₹2,000 – ₹6,000",
    category: "custom",
    image: "images/birthday-cake.png",
    description: "Fully customized fondant cake with any theme — characters, logos, or designs of your choice.",
    badge: "Custom"
  },
  {
    id: 12,
    name: "Black Forest Cake",
    price: "₹700 – ₹1,800",
    category: "birthday",
    image: "images/chocolate-cake.png",
    description: "Layers of chocolate sponge, whipped cream, cherries, and chocolate shavings — a classic!",
    badge: ""
  }
];

// Gallery images data
const galleryImages = [
  { src: "images/hero-cake.png", category: "wedding", caption: "Elegant Tiered Cake" },
  { src: "images/birthday-cake.png", category: "birthday", caption: "Birthday Celebration" },
  { src: "images/cupcakes.png", category: "cupcakes", caption: "Cupcake Collection" },
  { src: "images/chocolate-cake.png", category: "custom", caption: "Chocolate Truffle" },
  { src: "images/wedding-cake.png", category: "wedding", caption: "Wedding Masterpiece" },
  { src: "images/baker.png", category: "custom", caption: "Behind the Scenes" },
  { src: "images/hero-cake.png", category: "birthday", caption: "Custom Design" },
  { src: "images/cupcakes.png", category: "cupcakes", caption: "Party Cupcakes" },
  { src: "images/chocolate-cake.png", category: "birthday", caption: "Dark Chocolate" },
  { src: "images/wedding-cake.png", category: "wedding", caption: "Floral Wedding Cake" },
  { src: "images/birthday-cake.png", category: "custom", caption: "Custom Birthday" },
  { src: "images/hero-cake.png", category: "wedding", caption: "Rose Gold Cake" },
];


// ==================== DOM READY ====================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileNav();
  initScrollAnimations();
  initFeaturedCakes();
  initCakesPage();
  initGalleryPage();
  initLightbox();
  initCakeBuilder();
  initOrderForm();
  initContactForm();
  initInstagramGrid();
  setMinOrderDate();
});


// ==================== NAVBAR ====================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Only apply scroll behavior on home page (where navbar starts transparent)
  const isHomePage = document.querySelector('.hero');
  if (!isHomePage) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  // Close on link click
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });
}


// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}


// ==================== FEATURED CAKES (Home Page) ====================
function initFeaturedCakes() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  const featured = cakes.filter(c => c.badge).slice(0, 4);
  grid.innerHTML = featured.map(cake => createCakeCard(cake)).join('');
}


// ==================== CAKES PAGE ====================
function initCakesPage() {
  const grid = document.getElementById('cakesGrid');
  const filterBar = document.getElementById('filterBar');
  if (!grid || !filterBar) return;

  // Render all cakes
  renderCakes('all');

  // Filter buttons
  filterBar.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;

    filterBar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const filter = e.target.dataset.filter;
    renderCakes(filter);
  });
}

function renderCakes(filter) {
  const grid = document.getElementById('cakesGrid');
  if (!grid) return;

  const filtered = filter === 'all' ? cakes : cakes.filter(c => c.category === filter);
  grid.innerHTML = filtered.map((cake, i) => {
    const card = createCakeCard(cake);
    return card.replace('class="cake-card"', `class="cake-card" style="animation-delay: ${i * 0.1}s"`);
  }).join('');
}

function createCakeCard(cake) {
  return `
    <div class="cake-card">
      <div class="card-img-wrap">
        <img src="${cake.image}" alt="${cake.name}" class="card-img" loading="lazy">
        ${cake.badge ? `<span class="card-badge">${cake.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <h3 class="card-title">${cake.name}</h3>
        <div class="card-price">${cake.price}</div>
        <p class="card-desc">${cake.description}</p>
        <a href="order.html" class="card-btn">Order Now →</a>
      </div>
    </div>
  `;
}


// ==================== GALLERY PAGE ====================
function initGalleryPage() {
  const grid = document.getElementById('galleryGrid');
  const filterBar = document.getElementById('galleryFilter');
  if (!grid) return;

  renderGallery('all');

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter-btn')) return;

      filterBar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      renderGallery(e.target.dataset.filter);
    });
  }
}

function renderGallery(filter) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const filtered = filter === 'all' ? galleryImages : galleryImages.filter(img => img.category === filter);

  grid.innerHTML = filtered.map((img, i) => `
    <div class="gallery-item" data-index="${i}" onclick="openLightbox(${i}, 'gallery')">
      <img src="${img.src}" alt="${img.caption}" loading="lazy">
      <div class="gallery-item-overlay">
        <span>${img.caption}</span>
      </div>
    </div>
  `).join('');
}


// ==================== LIGHTBOX ====================
let currentLightboxImages = [];
let currentLightboxIndex = 0;

function initLightbox() {
  const overlay = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!overlay) return;

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => navigateLightbox(-1));
  nextBtn?.addEventListener('click', () => navigateLightbox(1));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  // Gallery preview items on home page
  document.querySelectorAll('.gp-item').forEach((item, i) => {
    item.addEventListener('click', () => {
      const imgs = document.querySelectorAll('.gp-item img');
      currentLightboxImages = Array.from(imgs).map(img => img.src);
      openLightboxDirect(i);
    });
  });
}

window.openLightbox = function(index, source) {
  if (source === 'gallery') {
    const filterBtn = document.querySelector('#galleryFilter .filter-btn.active');
    const filter = filterBtn ? filterBtn.dataset.filter : 'all';
    const filtered = filter === 'all' ? galleryImages : galleryImages.filter(img => img.category === filter);
    currentLightboxImages = filtered.map(img => img.src);
  }
  openLightboxDirect(index);
};

function openLightboxDirect(index) {
  const overlay = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (!overlay || !img) return;

  currentLightboxIndex = index;
  img.src = currentLightboxImages[index];
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const overlay = document.getElementById('lightbox');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  currentLightboxIndex += direction;
  if (currentLightboxIndex < 0) currentLightboxIndex = currentLightboxImages.length - 1;
  if (currentLightboxIndex >= currentLightboxImages.length) currentLightboxIndex = 0;

  const img = document.getElementById('lightboxImg');
  if (img) img.src = currentLightboxImages[currentLightboxIndex];
}


// ==================== CUSTOM CAKE BUILDER ====================
function initCakeBuilder() {
  const flavorSelect = document.getElementById('builderFlavor');
  const sizeSelect = document.getElementById('builderSize');
  const creamSelect = document.getElementById('builderCream');
  const priceDisplay = document.getElementById('builderPrice');
  const orderBtn = document.getElementById('builderOrderBtn');

  if (!flavorSelect || !sizeSelect || !creamSelect) return;

  function updatePrice() {
    const flavorPrice = parseInt(flavorSelect.selectedOptions[0].dataset.price) || 0;
    const sizePrice = parseInt(sizeSelect.selectedOptions[0].dataset.price) || 0;
    const creamPrice = parseInt(creamSelect.selectedOptions[0].dataset.price) || 0;
    const total = flavorPrice + sizePrice + creamPrice;

    if (priceDisplay) {
      priceDisplay.textContent = `₹${total.toLocaleString('en-IN')}`;
      priceDisplay.style.transform = 'scale(1.1)';
      setTimeout(() => priceDisplay.style.transform = 'scale(1)', 200);
    }
  }

  flavorSelect.addEventListener('change', updatePrice);
  sizeSelect.addEventListener('change', updatePrice);
  creamSelect.addEventListener('change', updatePrice);

  // Initial price
  updatePrice();

  // Order via WhatsApp
  if (orderBtn) {
    orderBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const flavor = flavorSelect.selectedOptions[0].textContent.split('(')[0].trim();
      const size = sizeSelect.value + ' kg';
      const cream = creamSelect.selectedOptions[0].textContent.split('(')[0].trim();
      const price = priceDisplay.textContent;

      const msg = `Hi! I'd like to order a custom cake:\n` +
        `🎂 Flavor: ${flavor}\n` +
        `📏 Size: ${size}\n` +
        `🍦 Frosting: ${cream}\n` +
        `💰 Est. Price: ${price}\n\n` +
        `Please confirm availability!`;

      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }
}


// ==================== ORDER FORM ====================
function initOrderForm() {
  const form = document.getElementById('orderForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('orderName').value;
    const phone = document.getElementById('orderPhone').value;
    const cakeType = document.getElementById('orderCakeType').value;
    const flavor = document.getElementById('orderFlavor').value;
    const weight = document.getElementById('orderWeight').value;
    const date = document.getElementById('orderDate').value;
    const message = document.getElementById('orderMessage').value;
    const notes = document.getElementById('orderNotes').value;

    const waMsg = `🎂 *New Cake Order — Sweet Crumbs*\n\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `🎂 Type: ${cakeType}\n` +
      `🍰 Flavor: ${flavor}\n` +
      `⚖️ Weight: ${weight}\n` +
      `📅 Delivery: ${date}\n` +
      `💬 Message: ${message || 'None'}\n` +
      `📝 Notes: ${notes || 'None'}\n\n` +
      `Please confirm this order. Thank you!`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(waMsg)}`, '_blank');
  });
}


// ==================== CONTACT FORM ====================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const phone = document.getElementById('contactPhone').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    const waMsg = `📩 *Message from Website*\n\n` +
      `👤 Name: ${name}\n` +
      `📧 Email: ${email}\n` +
      `📞 Phone: ${phone || 'Not provided'}\n` +
      `📌 Subject: ${subject || 'General'}\n` +
      `💬 Message: ${message}`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(waMsg)}`, '_blank');

    // Show success
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '✅ Message Sent!';
    btn.style.background = '#25d366';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}


// ==================== INSTAGRAM GRID ====================
function initInstagramGrid() {
  const grid = document.getElementById('instaGrid');
  if (!grid) return;

  const instaImages = [
    "images/hero-cake.png",
    "images/birthday-cake.png",
    "images/cupcakes.png",
    "images/chocolate-cake.png",
    "images/wedding-cake.png",
    "images/baker.png",
  ];

  grid.innerHTML = instaImages.map(src => `
    <div class="insta-item">
      <img src="${src}" alt="Instagram post" loading="lazy">
    </div>
  `).join('');
}


// ==================== UTILITIES ====================
function setMinOrderDate() {
  const dateInput = document.getElementById('orderDate');
  if (!dateInput) return;

  // Set minimum date to 2 days from today
  const today = new Date();
  today.setDate(today.getDate() + 2);
  dateInput.min = today.toISOString().split('T')[0];
}
