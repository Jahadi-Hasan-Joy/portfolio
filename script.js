/* ============ LOADER ============ */
document.body.classList.add("loading");

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
    document.body.classList.remove("loading");
    startHero();
  }, 1200);
});

/* ============ TYPING EFFECT ============ */
const roles = [
  "C# ASP.NET Core Developer",
  "Backend & REST API Builder",
  "Competitive Programmer",
  "Data Analytics Enthusiast",
];

function startHero() {
  const el = document.getElementById("typed");
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        return setTimeout(type, 1800);
      }
      return setTimeout(type, 70);
    }

    charIndex--;
    el.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      return setTimeout(type, 400);
    }
    setTimeout(type, 35);
  }

  type();
}

/* ============ REVEAL ON SCROLL ============ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      el.classList.add("in");
      revealObserver.unobserve(el);

      // reveal শেষ হলে delay সরিয়ে দাও, যাতে hover/tilt দ্রুত কাজ করে
      setTimeout(() => {
        el.style.transitionDelay = "0s";
        if (el.classList.contains("tilt")) {
          el.style.transition =
            "transform 0.25s ease-out, box-shadow 0.4s, border-color 0.4s, background 0.4s, opacity 0.5s";
        }
      }, 1400);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ============ COUNTER ANIMATION ============ */
function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const duration = 1800;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = (target * eased).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll(".count").forEach((el) => countObserver.observe(el));

/* ============ HEADER: SCROLL STATE + PROGRESS BAR ============ */
const header = document.getElementById("header");
const progress = document.getElementById("progress");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);

  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ============ ACTIVE NAV LINK ============ */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link[href^='#']");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach((s) => sectionObserver.observe(s));

/* ============ MOBILE MENU ============ */
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navMenu.classList.remove("open");
  })
);

/* ============ SMOOTH SCROLL ============ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ============ SKILL TABS (logo cards) ============ */
const skillTabs = document.querySelectorAll("#skillTabs .tab");
const skillCards = document.querySelectorAll("#skillsGrid .skill-card");

function showSkills(group) {
  let i = 0;
  skillCards.forEach((card) => {
    const show = card.dataset.group === group;
    card.classList.toggle("hidden", !show);
    card.classList.remove("pop");
    if (show) {
      void card.offsetWidth; // animation আবার চালু করার জন্য
      card.style.animationDelay = i++ * 60 + "ms";
      card.classList.add("pop");
    }
  });
}

showSkills("backend");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    skillTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    showSkills(tab.dataset.group);
  });
});

/* ============ PROJECT FILTER ============ */
const filterButtons = document.querySelectorAll("#projectFilter .tab");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.status === filter;
      card.classList.toggle("hidden", !show);

      if (show) {
        card.classList.add("in");
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "";
          });
        });
      }
    });
  });
});

/* ============ 3D TILT + MAGNETIC + CURSOR GLOW ============ */
const isTouch = window.matchMedia("(hover: none)").matches;

if (!isTouch) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -6;
      const rotateY = ((x - rect.width / 2) / rect.width) * 6;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });

  const glow = document.getElementById("cursorGlow");
  let gx = 0, gy = 0, cx = 0, cy = 0;

  window.addEventListener("mousemove", (e) => {
    gx = e.clientX;
    gy = e.clientY;
  });

  function moveGlow() {
    cx += (gx - cx) * 0.08;
    cy += (gy - cy) * 0.08;
    glow.style.left = cx + "px";
    glow.style.top = cy + "px";
    requestAnimationFrame(moveGlow);
  }

  moveGlow();
} else {
  document.getElementById("cursorGlow").style.display = "none";
}