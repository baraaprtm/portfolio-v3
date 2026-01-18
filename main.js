document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    if (preloader) preloader.classList.add("loaded");
  }, 800);

  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let width,
    height,
    particles = [];
  const particleCount = 60,
    connectionDistance = 150,
    mouseDistance = 200;
  let mouse = { x: null, y: null };
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.size = Math.random() * 2 + 1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
      if (mouse.x != null) {
        let dx = mouse.x - this.x,
          dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouseDistance) {
          const forceDirectionX = dx / distance,
            forceDirectionY = dy / distance;
          const force = (mouseDistance - distance) / mouseDistance;
          const directionX = forceDirectionX * force * 0.5,
            directionY = forceDirectionY * force * 0.5;
          this.x -= directionX;
          this.y -= directionY;
        }
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.5)";
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());
  }
  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      for (let j = i; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x,
          dy = particles[i].y - particles[j].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < connectionDistance) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${1 - distance / connectionDistance})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  initParticles();
  animateParticles();

  const nav = document.querySelector(".site-nav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    const sections = document.querySelectorAll("section, header");
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop;
      if (scrollY >= top - 100) current = section.getAttribute("id");
    });
    document.querySelectorAll(".desktop-nav a").forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href").includes(current)) a.classList.add("active");
    });
  });

  const toggle = document.querySelector(".nav-toggle"),
    mobileNav = document.querySelector(".mobile-nav"),
    overlay = document.querySelector(".nav-overlay"),
    mobileLinks = document.querySelectorAll(".mobile-nav a");
  function toggleMenu() {
    const isOpen = toggle.classList.contains("active");
    toggle.classList.toggle("active");
    mobileNav.classList.toggle("open");
    overlay.classList.toggle("active");
    document.body.style.overflow = isOpen ? "auto" : "hidden";
  }
  toggle.addEventListener("click", toggleMenu);
  overlay.addEventListener("click", toggleMenu);
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileNav.classList.contains("open")) toggleMenu();
    });
  });

  const typingEl = document.querySelector(".typing");
  if (typingEl) {
    const phrases = typingEl.dataset.phrases.split(",");
    let phraseIndex = 0,
      charIndex = 0,
      isDeleting = false;
    function type() {
      const currentPhrase = phrases[phraseIndex];
      typingEl.textContent = isDeleting
        ? currentPhrase.substring(0, charIndex - 1)
        : currentPhrase.substring(0, charIndex + 1);
      let typeSpeed = isDeleting ? 50 : 100;
      if (!isDeleting) charIndex++;
      else charIndex--;
      if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
      }
      setTimeout(type, typeSpeed);
    }
    type();
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card) => {
    const inner = card.querySelector(".card-inner");
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left,
        y = e.clientY - rect.top;
      const centerX = rect.width / 2,
        centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -15,
        rotateY = ((x - centerX) / centerX) * 15;
      inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
    card.addEventListener("mouseleave", () => {
      inner.style.transition = "transform 0.5s ease-out";
      inner.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
      setTimeout(() => {
        inner.style.transition = "transform 0.1s ease-out";
      }, 500);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1 },
  );
  cards.forEach((card) => observer.observe(card));

  // =========================
  // EMAILJS LOGIC (UPDATED WITH KEYS)
  // =========================

  // Initialize with Public Key
  emailjs.init("xc2lFPMSI_lkYDvlA");

  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const btn = this.querySelector('button[type="submit"]');
      const originalBtnText = btn.innerText;
      btn.innerText = "Sending...";
      btn.disabled = true;

      // Send Form with Service ID and Template ID
      emailjs.sendForm("service_ke7agz5", "template_smmmnxq", this).then(
        function () {
          console.log("SUCCESS!");
          alert("Pesan berhasil dikirim! Terima kasih.");
          contactForm.reset();
          btn.innerText = originalBtnText;
          btn.disabled = false;
        },
        function (error) {
          console.log("FAILED...", error);
          alert("Gagal mengirim pesan. Silakan coba lagi.");
          btn.innerText = originalBtnText;
          btn.disabled = false;
        },
      );
    });
  }
});
