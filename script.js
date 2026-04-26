 const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    // -----------------------------
    // Dark / Light mode toggle
    // -----------------------------
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme");

    function applyTheme(theme) {
      document.body.setAttribute("data-theme", theme);
      themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
      localStorage.setItem("theme", theme);
    }

    applyTheme(savedTheme || "dark");

    themeToggle.addEventListener("click", () => {
      const current = document.body.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // -----------------------------
    // Typing effect in hero subtitle
    // -----------------------------
    const typingElement = document.getElementById("typingSubtitle");
    const phrases = [
      "Student",
      "Computer Science Learner",
      "Web Enthusiast"
    ];

    let phraseIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];
      const displayedText = currentPhrase.substring(0, letterIndex);
      typingElement.textContent = displayedText;

      if (!isDeleting && letterIndex < currentPhrase.length) {
        letterIndex++;
      } else if (isDeleting && letterIndex > 0) {
        letterIndex--;
      } else if (!isDeleting && letterIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1000);
        return;
      } else {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }

      const speed = isDeleting ? 45 : 80;
      setTimeout(typeEffect, speed);
    }

    typeEffect();

    // -----------------------------
    // GSAP entrance animations
    // -----------------------------
    gsap.from(".navbar", {
      y: -40,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });

    gsap.from(".hero-card", {
      x: -40,
      opacity: 0,
      duration: 0.9,
      delay: 0.2,
      ease: "power2.out"
    });

    gsap.from(".hero-aside .stat", {
      x: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      delay: 0.4,
      ease: "power2.out"
    });

    // Animate cards when they appear in viewport
    const animatedItems = document.querySelectorAll(
      "#about .section-intro, .skill-card, .project-card, .contact-card"
    );

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.from(entry.target, {
              y: 24,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out"
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedItems.forEach((item) => observer.observe(item));
  