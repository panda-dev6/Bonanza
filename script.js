/* ==========================================================================
   Bonanza Ladies Salon Kalavad Road — Interactive UI & Animations
   ========================================================================== */

const salonServices = [
  {
    name: "Hair Cut & Style",
    category: "hair",
    categoryLabel: "Hair Care & Styling",
    description: "Precision haircuts and styling crafted to refresh your root and renew your mood."
  },
  {
    name: "Hair Spa & Nourishing Wash",
    category: "hair",
    categoryLabel: "Hair Care & Styling",
    description: "Deep conditioning hair spa and soothing head massage for soft, manageable hair."
  },
  {
    name: "Highlights, Keratin & Hair Botox",
    category: "hair",
    categoryLabel: "Hair Care & Styling",
    description: "Frizz-smoothing keratin care, hair botox treatments, and dimensional highlights."
  },
  {
    name: "Balayage & Color Hair",
    category: "hair",
    categoryLabel: "Hair Care & Styling",
    description: "Custom balayage color blends and salon hair coloring for rich tone and shine."
  },
  {
    name: "Hair Treatment, Blow Dry & Extensions",
    category: "hair",
    categoryLabel: "Hair Care & Styling",
    description: "Restorative hair treatments, blow dry, hairstyling, hair extensions, braids, and box braids."
  },
  {
    name: "Medicated Facials & Skin Facial",
    category: "skin",
    categoryLabel: "Skin, Facials & Waxing",
    description: "Targeted medicated facials and glowing skin facials suited to your skin needs."
  },
  {
    name: "Acne Treatments & Skin Care",
    category: "skin",
    categoryLabel: "Skin, Facials & Waxing",
    description: "Focused skin care and acne treatments designed for calm, balanced skin."
  },
  {
    name: "De-Tan & Tanning Care",
    category: "skin",
    categoryLabel: "Skin, Facials & Waxing",
    description: "Gentle de-tan and tanning treatments to restore natural radiance."
  },
  {
    name: "Body Waxing, Brazilian Waxing & Shaving",
    category: "skin",
    categoryLabel: "Skin, Facials & Waxing",
    description: "Hygienic body waxing, Brazilian waxing, and smooth shaving services."
  },
  {
    name: "Permanent Hair Removal",
    category: "skin",
    categoryLabel: "Skin, Facials & Waxing",
    description: "Long-term hair reduction care performed with attention and comfort."
  },
  {
    name: "Eyebrow Threading & Beautification",
    category: "nails",
    categoryLabel: "Nails, Brows & Lashes",
    description: "Neat eyebrow threading and brow shaping tailored to your facial balance."
  },
  {
    name: "Eyelashes",
    category: "nails",
    categoryLabel: "Nails, Brows & Lashes",
    description: "Eyelash styling to add natural definition or soft volume for any occasion."
  },
  {
    name: "Manicure & Pedicure",
    category: "nails",
    categoryLabel: "Nails, Brows & Lashes",
    description: "Pampering manicure and pedicure sessions for smooth hands and feet."
  },
  {
    name: "Nail Art, Gel, Acrylic & Extensions",
    category: "nails",
    categoryLabel: "Nails, Brows & Lashes",
    description: "Nail art, nails gel, acrylic nails, nail extensions, and stick-on nails."
  },
  {
    name: "Royal Wedding, Bridal & Reception Looks",
    category: "bridal",
    categoryLabel: "Bridal, Makeup & Spa",
    description: "Royal wedding looks, natural bridal looks, reception makeovers, wedding packages, and groom bridal makeup."
  },
  {
    name: "Sangeet, Haldi, Mahendi & Navratri Looks",
    category: "bridal",
    categoryLabel: "Bridal, Makeup & Spa",
    description: "Occasion makeup and hairstyles curated for sangeet, haldi, mahendi, navratri, party make-up, and permanent makeup."
  },
  {
    name: "Body Spa, Massage & Body Treatments",
    category: "bridal",
    categoryLabel: "Bridal, Makeup & Spa",
    description: "Relaxing body spa, massage sessions, and rejuvenating body treatments."
  },
  {
    name: "Online Booking & Mobile Salon Service",
    category: "bridal",
    categoryLabel: "Bridal, Makeup & Spa",
    description: "Easy appointment inquiries plus mobile salon services for events and celebrations."
  }
];

const testimonials = [
  {
    tag: "Reception Look",
    text: "This reception look is absolutely stunning, with the makeup serving as the breathtaking highlight and complementing the one-shoulder outfit and emerald jewelry.",
    name: "Happy Customer",
    meta: "Reception Makeup & Styling • 5-Star Look",
    initial: "R",
    photo: "images/look-reception.jpg",
    photoAlt: "Client reception makeup look with emerald jewelry"
  },
  {
    tag: "Natural Bridal Look",
    text: "Mesmerized by the makeup and hairstyle work! Delivered the exact natural bridal look wanted and boosted confidence with refined artistry.",
    name: "Happy Customer",
    meta: "Natural Bridal Look • 5-Star Look",
    initial: "N",
    photo: "images/look-natural-bridal.jpg",
    photoAlt: "Client natural bridal look in red attire"
  },
  {
    tag: "Mahendi Look",
    text: "In love with the mahendi look! Sharp winged eyeliner, glowing finish, and pearl-accented hair styling that added a royal touch.",
    name: "Happy Customer",
    meta: "Mahendi Look • 5-Star Look",
    initial: "M",
    photo: "images/look-mahendi.jpg",
    photoAlt: "Client mahendi look in green outfit"
  },
  {
    tag: "Sider Look",
    text: "Bonanza Salon exceeded expectations—flawless, radiant makeup and hair perfection that made the occasion feel truly special.",
    name: "Happy Customer",
    meta: "Sider Look • 5-Star Look",
    initial: "S",
    photo: "images/look-sider.jpg",
    photoAlt: "Client sider makeup and hair look"
  },
  {
    tag: "Haldi Look",
    text: "Flawless makeup with balanced, natural glow and smooth coordination across outfit, floral jewelry, and facial features.",
    name: "Happy Customer",
    meta: "Haldi Look • 5-Star Look",
    initial: "H",
    photo: "images/look-haldi.jpg",
    photoAlt: "Client haldi look with floral jewelry"
  },
  {
    tag: "Occasion Lehenga & Eye Makeup",
    text: "Detailed, classy eye makeup and luminous highlighter accentuating facial features to balance intricate lehenga styling for a special celebration.",
    name: "Happy Customer",
    meta: "Special Occasion Look • 5-Star Look",
    initial: "L",
    photo: "images/look-lehenga.jpg",
    photoAlt: "Client occasion look in red lehenga"
  },
  {
    tag: "Sangeet Bridal Look",
    text: "Glamorous sangeet bridal look with flawless makeup, careful attention to detail, and an elegant, cohesive finish.",
    name: "Happy Customer",
    meta: "Sangeet Bridal Look • 5-Star Look",
    initial: "G",
    photo: "images/look-sangeet-bridal.jpg",
    photoAlt: "Client sangeet bridal look in purple attire"
  },
  {
    tag: "Sangeet Look",
    text: "Glowing, defined makeup and a hairstyle that held up cleanly with an elegant finish for a memorable sangeet evening.",
    name: "Happy Customer",
    meta: "Sangeet Look • 5-Star Look",
    initial: "E",
    photo: "images/look-sangeet.jpg",
    photoAlt: "Client sangeet look under warm chandelier lighting"
  },
  {
    tag: "Navratri Look",
    text: "Stunning navratri look with subtle-yet-intense smokey eyes, matching lip shade, and a braided hairstyle with golden thread and pearl details.",
    name: "Happy Customer",
    meta: "Navratri Look • 5-Star Look",
    initial: "V",
    photo: "images/look-navratri.jpg",
    photoAlt: "Client navratri look in yellow attire with braided hairstyle"
  },
  {
    tag: "Special Occasion Ponytail Look",
    text: "Loved the glowing, natural makeup and trendy ponytail hairstyle—classy, photo-ready, and polished for a special celebration.",
    name: "Happy Customer",
    meta: "Occasion Ponytail Look • 5-Star Look",
    initial: "P",
    photo: "images/look-occasion.jpg",
    photoAlt: "Client special occasion look with ponytail hairstyle"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const dateInput = document.getElementById("preferredDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  /* -------------------- Hero Campaign Chips -------------------- */
  const campaignChips = document.querySelectorAll(".campaign-chip");
  const heroDynamicSub = document.getElementById("heroDynamicSub");

  campaignChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      campaignChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      const newSub = chip.getAttribute("data-sub");
      if (heroDynamicSub && newSub) {
        heroDynamicSub.style.opacity = "0";
        setTimeout(() => {
          heroDynamicSub.textContent = newSub;
          heroDynamicSub.style.opacity = "1";
        }, 160);
      }
    });
  });

  /* -------------------- Scroll Progress & Header -------------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${percent}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 20);
  });

  /* -------------------- Mobile Menu Toggle -------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* -------------------- Scroll Reveal Observer -------------------- */
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* -------------------- Interactive Service Explorer -------------------- */
  const servicesGrid = document.getElementById("servicesGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("serviceSearch");
  const noResultsMessage = document.getElementById("noResultsMessage");

  let activeCategory = "all";
  let searchQuery = "";

  function renderServices() {
    if (!servicesGrid) return;

    const filtered = salonServices.filter((service) => {
      const matchesCat = activeCategory === "all" || service.category === activeCategory;
      const matchesQuery =
        service.name.toLowerCase().includes(searchQuery) ||
        service.description.toLowerCase().includes(searchQuery) ||
        service.categoryLabel.toLowerCase().includes(searchQuery);
      return matchesCat && matchesQuery;
    });

    servicesGrid.innerHTML = "";

    if (filtered.length === 0) {
      noResultsMessage.classList.remove("hidden");
      return;
    }

    noResultsMessage.classList.add("hidden");

    filtered.forEach((service, index) => {
      const card = document.createElement("article");
      card.className = "service-card";
      card.style.animationDelay = `${Math.min(index * 0.04, 0.35)}s`;

      card.innerHTML = `
        <div>
          <span class="service-cat-tag">${service.categoryLabel}</span>
          <h3>${service.name}</h3>
          <p>${service.description}</p>
        </div>
        <button type="button" class="book-service-link" data-service="${service.name}">
          Book This Service <span aria-hidden="true">&rarr;</span>
        </button>
      `;

      servicesGrid.appendChild(card);
    });

    servicesGrid.querySelectorAll(".book-service-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenService = btn.getAttribute("data-service");
        const notesField = document.getElementById("clientNotes");
        const contactSection = document.getElementById("contact");

        if (notesField) {
          notesField.value = `Interested in: ${chosenService}`;
        }
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeCategory = btn.getAttribute("data-category");
      renderServices();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderServices();
    });
  }

  renderServices();

  /* -------------------- Testimonials & Looks Carousel -------------------- */
  let currentReviewIdx = 0;
  const testimonialCard = document.getElementById("testimonialCard");
  const testimonialTag = document.getElementById("testimonialTag");
  const testimonialText = document.getElementById("testimonialText");
  const testimonialName = document.getElementById("testimonialName");
  const testimonialMeta = document.getElementById("testimonialMeta");
  const testimonialInitial = document.getElementById("testimonialInitial");
  const testimonialPhoto = document.getElementById("testimonialPhoto");
  const testimonialPhotoWrap = document.getElementById("testimonialPhotoWrap");
  const carouselDots = document.getElementById("carouselDots");
  const prevReviewBtn = document.getElementById("prevReview");
  const nextReviewBtn = document.getElementById("nextReview");

  if (testimonialPhoto && testimonialPhotoWrap) {
    testimonialPhoto.addEventListener("error", () => {
      testimonialPhotoWrap.classList.add("photo-missing");
    });
    testimonialPhoto.addEventListener("load", () => {
      testimonialPhotoWrap.classList.remove("photo-missing");
    });
  }

  function renderDots() {
    if (!carouselDots) return;
    carouselDots.innerHTML = "";
    testimonials.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `dot ${idx === currentReviewIdx ? "active" : ""}`;
      dot.setAttribute("aria-label", `Show review ${idx + 1}`);
      dot.addEventListener("click", () => updateTestimonial(idx));
      carouselDots.appendChild(dot);
    });
  }

  function updateTestimonial(index) {
    currentReviewIdx = (index + testimonials.length) % testimonials.length;
    const item = testimonials[currentReviewIdx];

    if (testimonialCard) {
      testimonialCard.style.opacity = "0";
      setTimeout(() => {
        if (testimonialTag) testimonialTag.textContent = item.tag;
        testimonialText.textContent = item.text;
        testimonialName.textContent = item.name;
        testimonialMeta.textContent = item.meta;
        testimonialInitial.textContent = item.initial;

        if (testimonialPhoto && item.photo) {
          testimonialPhoto.src = item.photo;
          testimonialPhoto.alt = item.photoAlt || item.tag;
        }

        testimonialCard.style.opacity = "1";
      }, 160);
    }

    renderDots();
  }

  if (prevReviewBtn) {
    prevReviewBtn.addEventListener("click", () => updateTestimonial(currentReviewIdx - 1));
  }
  if (nextReviewBtn) {
    nextReviewBtn.addEventListener("click", () => updateTestimonial(currentReviewIdx + 1));
  }

  updateTestimonial(0);

  /* -------------------- Booking Form Validation -------------------- */
  const bookingForm = document.getElementById("bookingForm");
  const formSuccess = document.getElementById("formSuccess");
  const successSummary = document.getElementById("successSummary");
  const whatsappConfirmBtn = document.getElementById("whatsappConfirmBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("clientName").value.trim();
      const phone = document.getElementById("clientPhone").value.trim();
      const date = document.getElementById("preferredDate").value;
      const service = document.getElementById("serviceSelect").value;
      const notes = document.getElementById("clientNotes").value.trim();

      document.getElementById("nameError").textContent = "";
      document.getElementById("phoneError").textContent = "";
      document.getElementById("dateError").textContent = "";
      document.getElementById("serviceError").textContent = "";

      let isValid = true;

      if (name.length < 2) {
        document.getElementById("nameError").textContent = "Please enter your full name.";
        isValid = false;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 10) {
        document.getElementById("phoneError").textContent = "Please enter a valid 10-digit phone number.";
        isValid = false;
      }

      if (!date) {
        document.getElementById("dateError").textContent = "Please select a preferred date.";
        isValid = false;
      }

      if (!service) {
        document.getElementById("serviceError").textContent = "Please choose a service or look.";
        isValid = false;
      }

      if (!isValid) return;

      bookingForm.classList.add("hidden");
      formSuccess.classList.remove("hidden");

      successSummary.textContent = `Thank you, ${name}! Your inquiry for ${service} on ${date} is ready. You can also send it directly via WhatsApp to Bonanza Ladies Salon Kalavad Road.`;

      const waMessage = encodeURIComponent(
        `Hello Bonanza Ladies Salon Kalavad Road,\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nService: ${service}${notes ? `\nNotes: ${notes}` : ""}`
      );
      whatsappConfirmBtn.href = `https://wa.me/917777996614?text=${waMessage}`;
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", () => {
      bookingForm.reset();
      formSuccess.classList.add("hidden");
      bookingForm.classList.remove("hidden");
    });
  }

  /* -------------------- Newsletter Form Validation -------------------- */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterFeedback = document.getElementById("newsletterFeedback");

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailVal = newsletterEmail.value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (!validEmail) {
        newsletterFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      newsletterFeedback.textContent = `Subscribed ${emailVal} for salon updates and seasonal offers.`;
      newsletterEmail.value = "";
    });
  }
});