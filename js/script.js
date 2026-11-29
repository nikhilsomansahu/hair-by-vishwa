/**
 * HAIR BY VISHWA UNISEX SALON — CORE JAVASCRIPT
 * Strictly 100% Verified Data from Google Maps Listing
 * Includes Real-Time IST Open/Closed Status Badge, Real Photo Lightbox,
 * and Direct WhatsApp / Phone Integration.
 */

// Central Business Configuration — 100% Verified from Google Maps
const SALON_DATA = {
  name: "Hair by Vishwa Unisex salon",
  slogan: "HAIR • BEAUTY • SKIN",
  rating: 4.9,
  reviewCount: 39,
  address: "hair by Vishwa professional, 3A comercial complex, Old High Court Rd, in front of no 08, Bilaspur, Chhattisgarh 495001, India",
  phone: "07047712554",
  phoneFormatted: "+91 70477 12554",
  whatsappNumber: "917047712554",
  googleMapsUrl: "https://www.google.com/maps/place/Hair+by+Vishwa+Unisex+salon/@22.0783686,82.165363,1017m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a280bc49ab1183d:0x78dd1f09dca89290!8m2!3d22.0783686!4d82.165363!16s%2Fg%2F11nvvkvpjb",
  schedule: {
    1: { name: "Monday", open: 10, close: 21, closed: false },
    2: { name: "Tuesday", open: 0, close: 0, closed: true },
    3: { name: "Wednesday", open: 10, close: 21, closed: false },
    4: { name: "Thursday", open: 10, close: 21, closed: false },
    5: { name: "Friday", open: 10, close: 21, closed: false },
    6: { name: "Saturday", open: 10, close: 21, closed: false },
    0: { name: "Sunday", open: 10, close: 21, closed: false }
  }
};

// Verified services based on Google Maps categories and customer reviews
const VERIFIED_SERVICES = [
  "Women’s Haircut & Styling",
  "Keratin Hair Spa & Treatments",
  "Nanoplastia / Botox Treatment",
  "Hair Straightening & Smoothening",
  "Hair Colour / Root Touch-Up",
  "Balayage / Highlights / Ombre",
  "Signature Hair Colour Shades",
  "Manicure & Pedicure",
  "Facial Treatments & De-Tan",
  "Body Polishing & Massage",
  "Waxing (Rica / Bio Soft)",
  "Threading (Eyebrows, Upper Lip, Full Face)",
  "Men’s Haircut & Beard Grooming",
  "Men’s Hair Treatment / Colour"
];

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initLiveStatusBadge();
  initMobileMenu();
  initOfficialMenu();
  initShadePalette();
  initRealPhotoLightbox();
  initBookingForm();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. STICKY HEADER & SMOOTH NAVIGATION
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Smooth scroll with offset for sticky header
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#" || !targetId.startsWith("#")) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });

        // Close mobile drawer if open
        const mobileNav = document.getElementById("mobileNav");
        if (mobileNav && mobileNav.classList.contains("is-open")) {
          toggleMobileNav(false);
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. REAL-TIME IST OPEN/CLOSED STATUS BADGE (Asia/Kolkata Time)
   -------------------------------------------------------------------------- */
function initLiveStatusBadge() {
  const statusBadges = document.querySelectorAll(".live-status-badge");
  if (!statusBadges.length) return;

  function updateStatus() {
    // Current time in IST (Asia/Kolkata)
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const istDate = new Date(istString);

    const day = istDate.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
    const hours = istDate.getHours();
    const minutes = istDate.getMinutes();
    const currentDecimalHour = hours + minutes / 60;

    const daySchedule = SALON_DATA.schedule[day];

    let isOpen = false;
    let statusText = "";

    if (daySchedule.closed) {
      isOpen = false;
      statusText = "Closed Today (Tuesday) • Opens Wed 10:00 AM";
    } else if (currentDecimalHour >= daySchedule.open && currentDecimalHour < daySchedule.close) {
      isOpen = true;
      statusText = "Open Now • Closes at 9:00 PM";
    } else if (currentDecimalHour < daySchedule.open) {
      isOpen = false;
      statusText = "Closed Now • Opens at 10:00 AM";
    } else {
      isOpen = false;
      const nextDay = (day + 1) % 7;
      if (nextDay === 2) {
        statusText = "Closed Now • Opens Wed 10:00 AM";
      } else {
        statusText = "Closed Now • Opens Tomorrow 10:00 AM";
      }
    }

    statusBadges.forEach(badge => {
      badge.innerHTML = `
        <span class="status-indicator ${isOpen ? 'is-open' : 'is-closed'}"></span>
        <span class="status-text">${statusText}</span>
      `;
    });
  }

  updateStatus();
  // Refresh status every 60 seconds
  setInterval(updateStatus, 60000);
}

/* --------------------------------------------------------------------------
   3. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = mobileNav.classList.contains("is-open");
    toggleMobileNav(!isOpen);
  });

  mobileNav.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      toggleMobileNav(false);
    });
  });

  document.addEventListener("click", () => {
    if (mobileNav.classList.contains("is-open")) {
      toggleMobileNav(false);
    }
  });
}

function toggleMobileNav(open) {
  const toggleBtn = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (!toggleBtn || !mobileNav) return;

  if (open) {
    mobileNav.classList.add("is-open");
    toggleBtn.setAttribute("aria-expanded", "true");
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `;
  } else {
    mobileNav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    `;
  }
}

/* --------------------------------------------------------------------------
   3.5 SERVICE CATEGORY FILTER (HAIR • BEAUTY • SKIN)
   -------------------------------------------------------------------------- */
function initServiceFilter() {
  const tabs = document.querySelectorAll(".service-tab-btn");
  const cards = document.querySelectorAll(".service-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      tabs.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      cards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "flex";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. REAL PHOTO GALLERY & LIGHTBOX
   -------------------------------------------------------------------------- */
function initRealPhotoLightbox() {
  const galleryItems = document.querySelectorAll(".gallery-card");
  const modal = document.getElementById("galleryLightbox");
  const modalImg = document.getElementById("lightboxImage");
  const modalCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  if (!galleryItems.length || !modal) return;
  let lastActiveElement = null;

  const openLightbox = (item) => {
    const img = item.querySelector("img");
    const caption = item.getAttribute("data-caption") || "Hair by Vishwa Salon Photo";
    if (img && modalImg) {
      lastActiveElement = document.activeElement;
      modalImg.src = img.src;
      modalImg.alt = caption;
      if (modalCaption) modalCaption.textContent = caption;
      modal.classList.add("is-active");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }
  };

  const closeModal = () => {
    modal.classList.remove("is-active");
    document.body.style.overflow = "";
    if (lastActiveElement && typeof lastActiveElement.focus === "function") {
      lastActiveElement.focus();
    }
  };

  galleryItems.forEach(item => {
    item.addEventListener("click", () => openLightbox(item));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("is-active")) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5. VERIFIED WHATSAPP APPOINTMENT & ENQUIRY BUILDER (NO API)
   -------------------------------------------------------------------------- */
function initBookingForm() {
  const form = document.getElementById("appointmentForm");
  const serviceSelect = document.getElementById("bookService");
  const dateInput = document.getElementById("bookDate");
  const timeSelect = document.getElementById("bookTime");

  if (!form || !serviceSelect || !dateInput || !timeSelect) return;

  // Populate verified services
  serviceSelect.innerHTML = '<option value="">-- Select Service --</option>';
  VERIFIED_SERVICES.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    serviceSelect.appendChild(opt);
  });

  // Dynamic minimum date (Today in local time)
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;

  // Populate time slots (10:00 AM to 8:30 PM)
  generateTimeSlots(dateInput.value);

  dateInput.addEventListener("change", () => {
    validateTuesday(dateInput.value);
    generateTimeSlots(dateInput.value);
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    handleBookingSubmit(form);
  });

  // Clear validation errors in real-time as user types
  ["bookName", "bookPhone", "bookService", "bookDate", "bookTime"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const eventType = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventType, () => {
        el.classList.remove("is-invalid");
        const errSpan = document.getElementById(id.replace("book", "").toLowerCase() + "Error");
        if (errSpan) errSpan.classList.remove("visible");
      });
    }
  });

  // Attach quick booking buttons on service cards
  document.querySelectorAll(".service-quick-book").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const serviceName = btn.getAttribute("data-service");
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
      const bookingSec = document.getElementById("appointment");
      if (bookingSec) {
        const offset = bookingSec.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: offset, behavior: "smooth" });
      }
    });
  });
}

function validateTuesday(dateStr) {
  const errorEl = document.getElementById("dateError");
  const dateInput = document.getElementById("bookDate");
  if (!dateStr || !dateInput) return true;

  const chosenDate = new Date(dateStr + "T00:00:00");
  if (chosenDate.getDay() === 2) {
    if (errorEl) {
      errorEl.textContent = "Hair by Vishwa is closed on Tuesdays. Please select Wednesday through Monday.";
      errorEl.classList.add("visible");
    }
    dateInput.classList.add("is-invalid");
    return false;
  } else {
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
    dateInput.classList.remove("is-invalid");
    return true;
  }
}

function generateTimeSlots(selectedDateStr) {
  const timeSelect = document.getElementById("bookTime");
  if (!timeSelect) return;

  timeSelect.innerHTML = '<option value="">-- Select Time Slot --</option>';

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const isToday = selectedDateStr === todayStr;
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  for (let h = 10; h < 21; h++) {
    for (let m of [0, 30]) {
      if (h === 20 && m > 30) continue; // Last slot 8:30 PM

      if (isToday) {
        if (h < currentHour || (h === currentHour && m <= currentMinute + 15)) {
          continue;
        }
      }

      const h12 = h > 12 ? h - 12 : h;
      const ampm = h >= 12 ? "PM" : "AM";
      const slot = `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;

      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = slot;
      timeSelect.appendChild(opt);
    }
  }

  if (timeSelect.options.length <= 1 && isToday) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "No further slots available today. Please pick tomorrow.";
    opt.disabled = true;
    timeSelect.appendChild(opt);
  }
}

function handleBookingSubmit(form) {
  const nameInput = document.getElementById("bookName");
  const phoneInput = document.getElementById("bookPhone");
  const serviceSelect = document.getElementById("bookService");
  const dateInput = document.getElementById("bookDate");
  const timeSelect = document.getElementById("bookTime");
  const notesInput = document.getElementById("bookNotes");

  let isValid = true;
  document.querySelectorAll(".field-error-msg").forEach(el => el.classList.remove("visible"));
  document.querySelectorAll(".form-control").forEach(el => el.classList.remove("is-invalid"));

  if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
    showFieldError("nameError", nameInput, "Please enter your name.");
    isValid = false;
  }

  const phoneClean = phoneInput.value.replace(/[\s\-\(\)\+]/g, "");
  if (!phoneClean || phoneClean.length < 10) {
    showFieldError("phoneError", phoneInput, "Please enter a valid 10-digit mobile number.");
    isValid = false;
  }

  if (!serviceSelect.value) {
    showFieldError("serviceError", serviceSelect, "Please select a service.");
    isValid = false;
  }

  if (!dateInput.value) {
    showFieldError("dateError", dateInput, "Please select an appointment date.");
    isValid = false;
  } else if (!validateTuesday(dateInput.value)) {
    isValid = false;
  }

  if (!timeSelect.value) {
    showFieldError("timeError", timeSelect, "Please choose a time slot.");
    isValid = false;
  }

  if (!isValid) return;

  const dateObj = new Date(dateInput.value + "T00:00:00");
  const formattedDate = dateObj.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "short", day: "numeric" });
  const notes = notesInput.value.trim() || "None";

  const messageText = 
`Hello Hair by Vishwa Unisex salon!

I would like to book an appointment.

DETAILS:
• Name: ${nameInput.value.trim()}
• Phone: ${phoneInput.value.trim()}
• Service: ${serviceSelect.value}
• Date: ${formattedDate}
• Time Slot: ${timeSelect.value}
• Special Notes: ${notes}

Location: 3A Commercial Complex, Old High Court Rd, Bilaspur
Please confirm the availability. Thank you!`;

  const waUrl = `https://wa.me/${SALON_DATA.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function showFieldError(id, input, msg) {
  const err = document.getElementById(id);
  if (err) {
    err.textContent = msg;
    err.classList.add("visible");
  }
  if (input) {
    input.classList.add("is-invalid");
    input.focus();
  }
}

/* --------------------------------------------------------------------------
   6. INTERSECTION OBSERVER SCROLL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  document.querySelectorAll(".reveal-fade-up").forEach(el => el.classList.add("is-visible"));
}



/* --------------------------------------------------------------------------
   7B. OFFICIAL SALON MENU & CATEGORY TABS
   -------------------------------------------------------------------------- */
function initOfficialMenu() {
  const catBtns = document.querySelectorAll(".service-cat-btn");
  const panels = document.querySelectorAll(".menu-category-panel");
  const catTitle = document.getElementById("menuCatTitle");
  const catDesc = document.getElementById("menuCatDesc");
  const waBtn = document.getElementById("menuWhatsAppBtn");

  const catMeta = {
    "womens-hair": {
      title: "Women’s Hair",
      desc: "Expert haircuts, restorative spas, keratin treatments, and smoothing procedures."
    },
    "hair-colour": {
      title: "Hair Colour",
      desc: "Global colours, root touch-ups, balayage, highlights, and ammonia-free treatments."
    },
    "beauty-skin": {
      title: "Beauty & Skin",
      desc: "Manicures, pedicures, luxury body polishing, relaxing massages, and clean-up therapies."
    },
    "facials": {
      title: "Facials",
      desc: "Revitalizing botanical, de-tan, O3+, whitening, and bridal radiance facials."
    },
    "waxing": {
      title: "Waxing",
      desc: "Gentle, hygienic waxing using premium Rica and Bio Soft formulations."
    },
    "threading": {
      title: "Threading",
      desc: "High-precision eyebrow shaping and gentle facial threading for clean, defined beauty."
    },
    "mens-grooming": {
      title: "Men’s Grooming",
      desc: "Sharper cuts, beard sculpts, scalp treatments, keratin spas, and male hair colour."
    }
  };

  if (!catBtns.length || !panels.length) return;

  catBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const catId = btn.getAttribute("data-cat-id");
      
      // Update buttons
      catBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      // Update titles
      if (catMeta[catId]) {
        if (catTitle) catTitle.textContent = catMeta[catId].title;
        if (catDesc) catDesc.textContent = catMeta[catId].desc;
        if (waBtn) {
          const text = encodeURIComponent(`Hi Hair by Vishwa, I would like to book a ${catMeta[catId].title} service.`);
          waBtn.href = `https://wa.me/917047712554?text=${text}`;
        }
      }

      // Switch panels
      panels.forEach(p => {
        if (p.id === `panel-${catId}`) {
          p.style.display = "block";
          p.classList.add("reveal-fade-up", "revealed");
        } else {
          p.style.display = "none";
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7C. HAIR COLOUR SHADE PALETTE & MODAL DIALOG
   -------------------------------------------------------------------------- */
function initShadePalette() {
  const chips = document.querySelectorAll(".shade-chip-btn");
  const tiles = document.querySelectorAll(".shade-tile");
  const dlg = document.getElementById("dlg");
  if (!tiles.length || !dlg) return;

  // Filter chips
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => {
        c.classList.remove("active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");

      const family = chip.getAttribute("data-family");
      tiles.forEach(tile => {
        const tileFam = tile.getAttribute("data-fam");
        if (family === "All" || tileFam === family) {
          tile.style.display = "";
        } else {
          tile.style.display = "none";
        }
      });
    });
  });

  // Modal dialog elements
  const dimg = document.getElementById("dimg");
  const dname = document.getElementById("dname");
  const ddot = document.getElementById("ddot");
  const dhex = document.getElementById("dhex");
  const drgb = document.getElementById("drgb");
  const dbook = document.getElementById("dbook");
  const dclose = document.getElementById("dclose");
  const dprev = document.getElementById("dprev");
  const dnext = document.getElementById("dnext");

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `RGB ${r}, ${g}, ${b}`;
  };

  const getVisibleTiles = () => [...tiles].filter(t => t.style.display !== "none");
  let currentIndex = 0;

  const populateDialog = (tile) => {
    const name = tile.getAttribute("data-name");
    const hex = tile.getAttribute("data-hex");
    const slug = name.toLowerCase().replace(/ /g, "-");
    const imgUrl = `assets/images/shades/${slug}.jpg`;

    if (dimg) {
      dimg.src = imgUrl;
      dimg.alt = `${name} hair colour preview`;
    }
    if (dname) dname.textContent = name;
    if (ddot) ddot.style.backgroundColor = hex;
    if (dhex) dhex.textContent = hex;
    if (drgb) drgb.textContent = hexToRgb(hex);
    if (dbook) {
      const msg = encodeURIComponent(`Hi Hair by Vishwa, I’d like to book the ${name} hair colour.`);
      dbook.href = `https://wa.me/917047712554?text=${msg}`;
    }
  };

  tiles.forEach((tile, idx) => {
    tile.addEventListener("click", () => {
      const vis = getVisibleTiles();
      currentIndex = vis.indexOf(tile);
      if (currentIndex === -1) currentIndex = 0;
      populateDialog(tile);
      dlg.showModal();
    });
  });

  const stepShade = (direction) => {
    const vis = getVisibleTiles();
    if (!vis.length) return;
    currentIndex = (currentIndex + direction + vis.length) % vis.length;
    populateDialog(vis[currentIndex]);
  };

  if (dnext) dnext.addEventListener("click", () => stepShade(1));
  if (dprev) dprev.addEventListener("click", () => stepShade(-1));
  if (dclose) dclose.addEventListener("click", () => dlg.close());

  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  window.addEventListener("keydown", (e) => {
    if (!dlg.open) return;
    if (e.key === "ArrowRight") stepShade(1);
    if (e.key === "ArrowLeft") stepShade(-1);
  });
}
