/* ==========================================
   MHLONGO FUNERAL
   Developed by InsyncTech
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================
     Sticky Navbar
  ========================================== */
  const header = document.querySelector("header");

  const handleStickyNav = () => {
    header.classList.toggle("sticky", window.scrollY > 50);
  };
  window.addEventListener("scroll", handleStickyNav);
  handleStickyNav();

  /* ==========================================
     Reveal Elements on Scroll
  ========================================== */
  const revealElements = document.querySelectorAll(
    ".info-card, .service-card, .why-card, .step, .about-image, .about-text, .stat-card"
  );

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      if (el.getBoundingClientRect().top < triggerBottom) {
        el.classList.add("fade-up");
      }
    });
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  /* ==========================================
     Animated Statistics
  ========================================== */
  const counters = document.querySelectorAll(".counter");
  const speed = 200;

  counters.forEach(counter => {
    const updateCounter = () => {
      const target = +counter.dataset.target;
      const count = +counter.innerText;
      const increment = Math.ceil(target / speed);

      if (count < target) {
        counter.innerText = count + increment;
        setTimeout(updateCounter, 15);
      } else {
        counter.innerText = target;
      }
    };
    updateCounter();
  });

  /* ==========================================
     Active Navigation Link (scroll-spy)
  ========================================== */
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveLink = () => {
    const scrollPos = window.scrollY + (header.offsetHeight || 0) + 20;
    let current = sections[0];

    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) current = section;
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
    });
  };

  window.addEventListener("scroll", setActiveLink);
  setActiveLink();

  /* ==========================================
     Smooth Internal Scrolling
  ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ==========================================
     Dynamic Copyright Year
  ========================================== */
  const year = document.querySelector("#year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* ==========================================
     Mobile Navigation (hamburger drawer)
  ========================================== */
  const hamburger = document.querySelector(".hamburger");
  const body = document.body;

  if (hamburger && navLinks.length) {
    const navLinksContainer = document.querySelector(".nav-links");

    const toggleMenu = () => {
      hamburger.classList.toggle("active");
      navLinksContainer.classList.toggle("active");
      body.classList.toggle("menu-open");
    };

    const closeMenu = () => {
      hamburger.classList.remove("active");
      navLinksContainer.classList.remove("active");
      body.classList.remove("menu-open");
    };

    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    navLinks.forEach(item => item.addEventListener("click", closeMenu));

    document.addEventListener("click", (e) => {
      if (
        navLinksContainer.classList.contains("active") &&
        !navLinksContainer.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ==========================================
     Dark Mode
  ========================================== */
  const themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    const updateThemeIcon = () => {
      const isDark = body.classList.contains("dark-mode");
      themeToggle.innerHTML = isDark ? "☀️" : "🌙";
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    };

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      body.classList.toggle("dark-mode", savedTheme === "dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      body.classList.toggle("dark-mode", prefersDark);
    }
    updateThemeIcon();

    themeToggle.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      localStorage.setItem("theme", body.classList.contains("dark-mode") ? "dark" : "light");
      updateThemeIcon();
    });
  }

  /* ==========================================
     Gallery Slideshow
  ========================================== */
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  const slider = document.querySelector(".slideshow-container");

  if (slides.length) {
    let slideIndex = 0;
    let autoSlide;

    const showSlide = (index) => {
      if (index >= slides.length) slideIndex = 0;
      else if (index < 0) slideIndex = slides.length - 1;
      else slideIndex = index;

      slides.forEach(slide => (slide.style.display = "none"));
      dots.forEach(dot => dot.classList.remove("active"));

      slides[slideIndex].style.display = "block";
      if (dots[slideIndex]) dots[slideIndex].classList.add("active");
    };

    const nextSlide = () => showSlide(slideIndex + 1);
    const previousSlide = () => showSlide(slideIndex - 1);

    const startAutoSlide = () => { autoSlide = setInterval(nextSlide, 5000); };
    const stopAutoSlide = () => clearInterval(autoSlide);
    const restartAutoSlide = () => { stopAutoSlide(); startAutoSlide(); };

    if (nextBtn) nextBtn.addEventListener("click", () => { nextSlide(); restartAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener("click", () => { previousSlide(); restartAutoSlide(); });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => { showSlide(index); restartAutoSlide(); });
    });

    if (slider) {
      slider.addEventListener("mouseenter", stopAutoSlide);
      slider.addEventListener("mouseleave", startAutoSlide);

      let touchStartX = 0;
      let touchEndX = 0;

      slider.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      });

      slider.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const distance = touchStartX - touchEndX;
        if (distance > 50) nextSlide();
        if (distance < -50) previousSlide();
        restartAutoSlide();
      });
    }

    showSlide(slideIndex);
    startAutoSlide();
  }

});