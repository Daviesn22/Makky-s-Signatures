// ============================================
// BACKGROUND SLIDESHOW FUNCTIONALITY
// ============================================

let currentSlide = 0;

function initSlideshow() {
  const slides = document.querySelectorAll(".slide");
  if (slides.length === 0) return;

  // Show first slide
  slides[0].classList.add("active");

  // Change slide every 6 seconds
  setInterval(() => {
    changeSlide(slides);
  }, 6000);
}

function changeSlide(slides) {
  // Remove active class from current slide
  slides[currentSlide].classList.remove("active");

  // Move to next slide
  currentSlide = (currentSlide + 1) % slides.length;

  // Add active class to new slide
  slides[currentSlide].classList.add("active");
}

// ============================================
// MAGAZINE FUNCTIONALITY
// ============================================

// API Configuration
const API_BASE = "http://localhost:5000/api";

// Pexels API config (set your key before using live feed)
const PEXELS_API_KEY = "YOUR_PEXELS_API_KEY"; // replace with actual key
const PEXELS_BASE = "https://api.pexels.com/v1/search";

let allMagazines = [];
let displayedMagazines = [];
let currentFilter = "all";
let currentPage = 1;
const itemsPerPage = 6;

// Initialize magazines on page load
async function initMagazines() {
  try {
    const response = await fetch(`${API_BASE}/magazines?sort=newest&limit=100`);
    const data = await response.json();

    if (data.success) {
      allMagazines = data.data;
      loadMagazines("all");
    } else {
      console.error("Failed to load magazines");
      loadSampleMagazines();
    }
  } catch (error) {
    console.warn("API not available, using local data");
    loadSampleMagazines();
  }
}

// Live Pexels integration
async function fetchPexelsStyles(query = "ankara fashion") {
  const feed = document.getElementById("pexels-feed");
  if (!feed) return;

  feed.innerHTML = `<div class="magazine-loading"><i class="fas fa-spinner fa-spin"></i> Loading live styles...</div>`;

  if (!PEXELS_API_KEY || PEXELS_API_KEY === "YOUR_PEXELS_API_KEY") {
    feed.innerHTML = `<p style="text-align:center;color:var(--text-dark);">Please set your Pexels API key in script.js (PEXELS_API_KEY) to load live images.</p>`;
    return;
  }

  try {
    const response = await fetch(
      `${PEXELS_BASE}?query=${encodeURIComponent(query)}&per_page=20`,
      {
        headers: {
          Authorization: PEXELS_API_KEY,
        },
      },
    );

    const data = await response.json();

    if (!data.photos || data.photos.length === 0) {
      feed.innerHTML = `<p style="text-align:center;color:var(--text-dark);">No live styles returned from Pexels for "${query}".</p>`;
      return;
    }

    feed.innerHTML = data.photos
      .map(
        (photo) => `
        <div class="pexels-item">
          <img src="${photo.src.medium}" alt="${photo.alt || "Ankara style"}" />
          <div class="pexels-tag">${photo.photographer || "Pexels"}</div>
        </div>
      `,
      )
      .join("");
  } catch (error) {
    console.error("Pexels fetch failed", error);
    feed.innerHTML = `<p style="text-align:center;color:var(--text-dark);">Live fetch unavailable. Check your API key or internet connection.</p>`;
  }
}

// Load sample magazines (fallback if API not available)
function loadSampleMagazines() {
  allMagazines = [
    {
      id: 1,
      title: "Regal Elegance",
      category: "Regal Collection",
      description: "Luxury fabrics with royal aesthetics and premium finishes",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=500&fit=crop",
      difficulty: "Intermediate",
      color: "#2d1b40",
      tags: ["royal", "luxury", "gold", "purple"],
      views: 1250,
      likes: 324,
    },
    {
      id: 2,
      title: "Earthy Tones",
      category: "Earthy Elegance",
      description: "Natural colors inspired by Nigerian landscape",
      image:
        "https://images.unsplash.com/photo-1527273104984-7991f09e0d52?w=400&h=500&fit=crop",
      difficulty: "Beginner",
      color: "#1a3a3a",
      tags: ["natural", "earth", "green", "brown"],
      views: 892,
      likes: 267,
    },
    {
      id: 3,
      title: "Bold Fusion",
      category: "Vibrant Fusion",
      description: "Bold colors celebrating cultural diversity",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=500&fit=crop",
      difficulty: "Advanced",
      color: "#3a1a2e",
      tags: ["bold", "vibrant", "cultural"],
      views: 1543,
      likes: 456,
    },
    {
      id: 4,
      title: "Midnight Elegance",
      category: "Midnight Dreams",
      description: "Sophisticated dark tones with golden accents",
      image:
        "https://images.unsplash.com/photo-1594409122500-06ff1bdae0bb?w=400&h=500&fit=crop",
      difficulty: "Intermediate",
      color: "#2a1a3a",
      tags: ["dark", "midnight", "gold"],
      views: 2103,
      likes: 678,
    },
    {
      id: 5,
      title: "Timeless Beauty",
      category: "Eternal Beauty",
      description: "Designs that never go out of style",
      image:
        "https://images.unsplash.com/photo-1599599810694-b5ac4dd00b45?w=400&h=500&fit=crop",
      difficulty: "Beginner",
      color: "#1a2a3a",
      tags: ["timeless", "classic"],
      views: 1876,
      likes: 512,
    },
    {
      id: 6,
      title: "Golden Hour",
      category: "Golden Hour",
      description: "Warm, luminous fabrics for any occasion",
      image:
        "https://images.unsplash.com/photo-1528541521115-9e51f3a4e5ea?w=400&h=500&fit=crop",
      difficulty: "Beginner",
      color: "#3a2a1a",
      tags: ["gold", "warm"],
      views: 945,
      likes: 298,
    },
  ];
  loadMagazines("all");
}

// Load magazines based on filter
function loadMagazines(filter) {
  currentFilter = filter;
  currentPage = 1;

  if (filter === "all") {
    displayedMagazines = allMagazines;
  } else if (filter === "newest") {
    displayedMagazines = [...allMagazines].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );
  } else if (filter === "trending") {
    displayedMagazines = [...allMagazines].sort((a, b) => b.likes - a.likes);
  } else if (filter === "women") {
    displayedMagazines = allMagazines.filter(
      (magazine) =>
        magazine.tags.includes("women") ||
        magazine.tags.includes("female") ||
        magazine.category.toLowerCase().includes("women") ||
        magazine.title.toLowerCase().includes("women"),
    );
  } else if (filter === "men") {
    displayedMagazines = allMagazines.filter(
      (magazine) =>
        magazine.tags.includes("men") ||
        magazine.tags.includes("male") ||
        magazine.category.toLowerCase().includes("men") ||
        magazine.title.toLowerCase().includes("men"),
    );
  } else if (filter === "unisex") {
    displayedMagazines = allMagazines.filter(
      (magazine) =>
        magazine.tags.includes("unisex") ||
        magazine.tags.includes("both") ||
        magazine.category.toLowerCase().includes("unisex") ||
        magazine.title.toLowerCase().includes("unisex"),
    );
  } else {
    // Filter by category/tag
    displayedMagazines = allMagazines.filter(
      (magazine) =>
        magazine.tags.some((tag) =>
          tag.toLowerCase().includes(filter.toLowerCase()),
        ) || magazine.category.toLowerCase().includes(filter.toLowerCase()),
    );
  }

  renderMagazines();
  updateLoadMoreBtn();
  loadSuggestions();
}

// Render magazines to the grid
function renderMagazines() {
  const grid = document.getElementById("magazine-grid");
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const magazinesToShow = displayedMagazines.slice(0, end);

  grid.innerHTML = magazinesToShow
    .map(
      (magazine) => `
        <div class="magazine-card" onclick="openMagazineModal(${magazine.id})">
            <div style="position: relative;">
                <img src="${magazine.image}" alt="${magazine.title}" class="magazine-image">
                <span class="magazine-label">${magazine.category}</span>
                <span class="magazine-difficulty">${magazine.difficulty}</span>
            </div>
            <div class="magazine-content">
                <h3 class="magazine-title">${magazine.title}</h3>
                <p class="magazine-category">${magazine.category}</p>
                <p class="magazine-description">${magazine.description}</p>
            </div>
            <div class="magazine-footer">
                <div class="magazine-stats">
                    <span class="magazine-stat">
                        <i class="fas fa-eye"></i>
                        ${magazine.views.toLocaleString()}
                    </span>
                    <span class="magazine-stat">
                        <i class="fas fa-heart"></i>
                        ${magazine.likes.toLocaleString()}
                    </span>
                </div>
                <button class="magazine-action-btn" onclick="event.stopPropagation(); likeMagazine(${magazine.id})">
                    <i class="fas fa-heart"></i> Like
                </button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Update load more button
function updateLoadMoreBtn() {
  const btn = document.getElementById("load-more-btn");
  const totalDisplayed = currentPage * itemsPerPage;

  if (totalDisplayed >= displayedMagazines.length) {
    btn.style.display = "none";
  } else {
    btn.style.display = "block";
  }
}

// Open magazine modal
function openMagazineModal(id) {
  const magazine = allMagazines.find((m) => m.id === id);
  if (!magazine) return;

  document.getElementById("modal-title").textContent = magazine.title;
  document.getElementById("modal-image").src = magazine.image;
  document.getElementById("modal-category").textContent = magazine.category;
  document.getElementById("modal-description").textContent =
    magazine.description;
  document.getElementById("modal-difficulty").textContent = magazine.difficulty;
  document.getElementById("modal-views").textContent =
    magazine.views.toLocaleString();
  document.getElementById("modal-likes").textContent =
    magazine.likes.toLocaleString();

  const tagsContainer = document.getElementById("modal-tags");
  tagsContainer.innerHTML = magazine.tags
    .map((tag) => `<span class="tag">#${tag}</span>`)
    .join("");

  const modal = document.getElementById("magazine-modal");
  modal.classList.add("active");

  // Store current magazine for like button
  document.getElementById("like-btn").onclick = () => likeMagazine(id);

  // View count
  viewMagazine(id);
}

// Close modal
function closeMagazineModal() {
  document.getElementById("magazine-modal").classList.remove("active");
}

// Like magazine
async function likeMagazine(id) {
  const magazine = allMagazines.find((m) => m.id === id);
  if (!magazine) return;

  try {
    const response = await fetch(`${API_BASE}/magazines/${id}/like`, {
      method: "POST",
    });

    const data = await response.json();
    if (data.success) {
      magazine.likes = data.likes;
      document.getElementById("modal-likes").textContent =
        magazine.likes.toLocaleString();
      renderMagazines();
    }
  } catch (error) {
    console.log("Offline: incrementing likes locally");
    magazine.likes += 1;
    document.getElementById("modal-likes").textContent =
      magazine.likes.toLocaleString();
    renderMagazines();
  }
}

// View magazine (increment view count)
async function viewMagazine(id) {
  const magazine = allMagazines.find((m) => m.id === id);
  if (!magazine) return;

  try {
    const response = await fetch(`${API_BASE}/magazines/${id}/view`, {
      method: "POST",
    });

    const data = await response.json();
    if (data.success) {
      magazine.views = data.views;
    }
  } catch (error) {
    console.log("Offline: incrementing views locally");
    magazine.views += 1;
  }
}

// Search magazines
function searchMagazines(query) {
  if (!query.trim()) {
    loadMagazines(currentFilter);
    return;
  }

  const filtered = allMagazines.filter(
    (magazine) =>
      magazine.title.toLowerCase().includes(query.toLowerCase()) ||
      magazine.description.toLowerCase().includes(query.toLowerCase()) ||
      magazine.category.toLowerCase().includes(query.toLowerCase()) ||
      magazine.tags.some((tag) =>
        tag.toLowerCase().includes(query.toLowerCase()),
      ),
  );

  displayedMagazines = filtered;
  currentPage = 1;
  renderMagazines();
  updateLoadMoreBtn();
}

// Load style suggestions
function loadSuggestions() {
  const suggestionsGrid = document.getElementById("suggestions-grid");
  if (!suggestionsGrid) return;

  // Get random suggestions excluding currently displayed magazines
  const displayedIds = displayedMagazines
    .slice(0, currentPage * itemsPerPage)
    .map((m) => m.id);
  const suggestions = allMagazines
    .filter((magazine) => !displayedIds.includes(magazine.id))
    .sort(() => Math.random() - 0.5)
    .slice(0, 6);

  suggestionsGrid.innerHTML = suggestions
    .map(
      (suggestion) => `
      <div class="suggestion-item" onclick="openMagazineModal(${suggestion.id})">
        <img src="${suggestion.image}" alt="${suggestion.title}" class="suggestion-image">
        <div class="suggestion-info">
          <h4 class="suggestion-title">${suggestion.title}</h4>
          <p class="suggestion-category">${suggestion.category}</p>
        </div>
      </div>
    `,
    )
    .join("");
}

// Initialize magazine event listeners
document.addEventListener("DOMContentLoaded", () => {
  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      loadMagazines(btn.dataset.filter);
    });
  });

  // Search input
  const searchInput = document.getElementById("magazine-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchMagazines(e.target.value);
    });
  }

  // Load more button
  const loadMoreBtn = document.getElementById("load-more-btn");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", loadMoreMagazines);
  }

  // Modal close button
  const modalClose = document.querySelector(".modal-close");
  if (modalClose) {
    modalClose.addEventListener("click", closeMagazineModal);
  }

  // Modal background click to close
  const modal = document.getElementById("magazine-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeMagazineModal();
      }
    });
  }

  // Search tags
  document.querySelectorAll(".search-tag").forEach((tag) => {
    tag.addEventListener("click", () => {
      const searchTerm = tag.dataset.search;
      document.getElementById("magazine-search").value = searchTerm;
      searchMagazines(searchTerm);
    });
  });

  // Pexels live feed controls
  const pexelsInput = document.getElementById("pexels-query");
  const pexelsRefresh = document.getElementById("pexels-refresh");

  if (pexelsRefresh) {
    pexelsRefresh.addEventListener("click", () => {
      const query = pexelsInput?.value.trim() || "ankara fashion";
      fetchPexelsStyles(query);
    });
  }

  // Initialize magazines
  if (document.getElementById("magazine-grid")) {
    initMagazines();
  }

  // Initialize live Pexels feed if present
  if (document.getElementById("pexels-feed")) {
    const query = pexelsInput?.value.trim() || "ankara fashion";
    fetchPexelsStyles(query);
  }
});

/* ============================================
   PREVIOUS FUNCTIONALITY CONTINUES BELOW
   ============================================ */

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Navbar scroll effect
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.borderBottomColor = "rgba(212, 175, 55, 0.3)";
  } else {
    navbar.style.borderBottomColor = "rgba(212, 175, 55, 0.2)";
  }
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(
  ".about, .gallery, .services, .contact",
);

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "slideFromBottom 0.8s ease-out forwards";
    }
  });
}, observerOptions);

revealElements.forEach((element) => {
  observer.observe(element);
});

// Gallery item animation
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item, index) => {
  item.style.animation = `slideFromBottom 0.8s ease-out ${index * 0.1}s backwards`;
});

// Service card stagger animation
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card, index) => {
  card.style.animation = `slideFromBottom 0.8s ease-out ${index * 0.1}s backwards`;
});

// Add parallax effect to hero section
const hero = document.querySelector(".hero");
const shapes = document.querySelectorAll(".floating-shape");

window.addEventListener("mousemove", (e) => {
  const xPercent = e.clientX / window.innerWidth;
  const yPercent = e.clientY / window.innerHeight;

  shapes.forEach((shape, index) => {
    const moveX = xPercent * (index + 1) * 20;
    const moveY = yPercent * (index + 1) * 20;
    shape.style.transform = `translateX(${moveX}px) translateY(${moveY}px)`;
  });
});

// Form submission handler
function handleFormSubmit(event) {
  event.preventDefault();

  // Get form data
  const form = event.target;
  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const subject = form.querySelector('input[placeholder="Subject"]').value;
  const message = form.querySelector("textarea").value;

  // Validate form
  if (name && email && subject && message) {
    // Create success message
    const successMessage = document.createElement("div");
    successMessage.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #D4AF37 0%, #e0c158 100%);
            color: #000;
            padding: 1.5rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            z-index: 2000;
            box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
            animation: slideInRight 0.5s ease-out;
        `;
    successMessage.innerHTML =
      "✓ Message sent successfully! We'll get back to you soon.";

    document.body.appendChild(successMessage);

    // Remove message after 5 seconds
    setTimeout(() => {
      successMessage.style.animation = "slideOutRight 0.5s ease-out forwards";
      setTimeout(() => successMessage.remove(), 500);
    }, 5000);

    // Clear form
    form.reset();
  } else {
    alert("Please fill in all fields!");
  }
}

// Add animation keyframes dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    @keyframes slideFromBottom {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Add smooth scroll animation on button click
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Dynamic counter animation for stats
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value + (element.dataset.suffix || "");
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Add hover effects to interactive elements
const interactiveElements = document.querySelectorAll(
  ".gallery-item, .service-card, .feature",
);

interactiveElements.forEach((element) => {
  element.addEventListener("mouseenter", function () {
    this.style.boxShadow = "0 20px 50px rgba(212, 175, 55, 0.2)";
  });

  element.addEventListener("mouseleave", function () {
    this.style.boxShadow = "";
  });
});

// Lazy loading animation for images (if added in future)
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.opacity = "1";
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img").forEach((img) => imageObserver.observe(img));
}

// Add page load animation
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Add active state to navigation based on scroll position
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.style.color = "var(--primary-color)";
    } else {
      link.style.color = "var(--text-light)";
    }
  });
});

// Initialize animations on load
document.addEventListener("DOMContentLoaded", () => {
  // Initialize background slideshow
  initSlideshow();

  // Add fade-in animation to page
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease-in";
    document.body.style.opacity = "1";
  }, 100);
});

// Add ripple effect to buttons
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple-animation 0.6s ease-out;
        `;

    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation
const rippleStyle = document.createElement("style");
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

console.log("✨ Makky's Signatures - Website Loaded Successfully! ✨");
