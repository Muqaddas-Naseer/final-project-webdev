      // small JS for guests and date min/default and small entrance animations
        (function () {
            const root = document.documentElement;
            const guestCountEl = document.getElementById('guestCount');
            const inc = document.getElementById('guestInc');
            const dec = document.getElementById('guestDec');
            let guests = 1;
            inc.addEventListener('click', () => { guests = Math.min(20, guests + 1); guestCountEl.textContent = guests; });
            dec.addEventListener('click', () => { guests = Math.max(1, guests - 1); guestCountEl.textContent = guests; });

            // set date min to today
            const dateInput = document.getElementById('date');
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            dateInput.min = `${yyyy}-${mm}-${dd}`;
            // default to two weeks from today
            const d2 = new Date(today.getTime() + 1000 * 60 * 60 * 24 * 14);
            const mm2 = String(d2.getMonth() + 1).padStart(2, '0');
            const dd2 = String(d2.getDate()).padStart(2, '0');
            dateInput.value = `${d2.getFullYear()}-${mm2}-${dd2}`;

            // entrance animation toggle
            window.addEventListener('load', () => {
                document.body.classList.add('loaded');
                // fade-in-up children
                document.querySelectorAll('.fade-in-up').forEach((el, i) => {
                    el.style.transition = 'opacity 400ms ease, transform 500ms cubic-bezier(.2,.9,.3,1)';
                    el.style.transitionDelay = (i * 80) + 'ms';
                    el.style.opacity = 1;
                    el.style.transform = 'translateY(0)';
                });
            });

            // search handling (demo)
            window.doSearch = function () {
                const dest = document.getElementById('destination').value || '(any)';
                const type = document.getElementById('type').value || '(any)';
                const when = document.getElementById('date').value;
                console.log('Search ->', { destination: dest, type: type, when: when, guests });
                // small confirmation pulse on button
                const btn = document.querySelector('.search-btn');
                btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(.98)' }, { transform: 'scale(1)' }], { duration: 180 });
                // in real site you'd proceed to results page
                alert(`Searching:\nDestination: ${dest}\nType: ${type}\nWhen: ${when}\nGuests: ${guests}`);
            };
        })();

        // header js 

        // Mobile menu toggle
        document.getElementById('burger').addEventListener('click', () => {
            document.getElementById('mobile').classList.toggle('open');
        });

        // Dropdown menus
        document.querySelectorAll('.dd>button').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                btn.parentElement.classList.toggle('open');
            });
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', () => {
            document.querySelectorAll('.dd').forEach(d => d.classList.remove('open'));
        });

document.addEventListener("DOMContentLoaded", function () {
    const title = document.querySelector(".title");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          title.classList.add("visible");
        }
      });
    }, { threshold: 0.3 }); // triggers when 30% visible

    observer.observe(title);
  });
(function () {
  function initReveal() {
    const targets = document.querySelectorAll('.reveal-title');
    if (!targets.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target); // run once
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });

    targets.forEach((el) => io.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();



document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("tdScroll");
  const dotsContainer = document.getElementById("tdDots");
  const cardsPerView = 4;
  const totalDots = Math.ceil(container.children.length / cardsPerView);

  // Create dots
  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement("span");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      container.scrollTo({
        left: container.offsetWidth * i,
        behavior: "smooth"
      });
    });
    dotsContainer.appendChild(dot);
  }

  // Update active dot on scroll
  container.addEventListener("scroll", () => {
    const index = Math.round(container.scrollLeft / container.offsetWidth);
    document.querySelectorAll("#tdDots span").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".td-header");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        header.classList.add("show");
        observer.unobserve(header);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(header);
});


document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".td-card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((card, i) => {
          setTimeout(() => {
            card.classList.add("visible");
          }, i * 400); // stagger delay between cards
        });
        observer.disconnect(); // run only once
      }
    });
  }, { threshold: 0.4 });

  observer.observe(document.querySelector(".top-destinations"));
});

// tours

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('#featured-tours .tour-card');
  if (!('IntersectionObserver' in window) || !cards.length) {
    // basic fallback: show immediately
    cards.forEach(c => c.classList.add('reveal'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // stagger delay based on order in DOM
        const index = [...cards].indexOf(entry.target);
        entry.target.style.setProperty('--delay', `${index * 90}ms`);
        entry.target.classList.add('reveal');
        io.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

  cards.forEach(card => io.observe(card));
});

// why best

// === WHY BEST (safe + scoped) ===
document.addEventListener('DOMContentLoaded', () => {
  const section = document.getElementById('whyBest');
  if (!section) return; // guard if section isn't on this page

  // start visible by default; JS will add this to enable the entry animation
  section.setAttribute('data-animate', 'false');

  // supports either BEM (.why-best__number) or your earlier (.number)
  const numbers = section.querySelectorAll('.why-best__number, .number');
  let counted = false;

  function animateCount(el) {
    const target = Number(el.getAttribute('data-target')) || 0;
    const duration = 1200; // ms
    const startVal = 1;
    const startTime = performance.now();

    function tick(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const value = Math.max(startVal, Math.floor(t * target));
      el.textContent = value.toLocaleString();
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Fallback: if IO not supported, just show and count
  if (!('IntersectionObserver' in window)) {
    section.setAttribute('data-animate', 'true');
    if (!counted) { numbers.forEach(animateCount); counted = true; }
    return;
  }

  // Use a unique name to avoid clashes with other observers in your file
  const wbObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        section.setAttribute('data-animate', 'true');
        if (!counted) {
          numbers.forEach(animateCount);
          counted = true;
        }
        obs.unobserve(section); // run once
      }
    });
  }, { threshold: 0.5});

  wbObserver.observe(section);
});




// travel image 
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelector('.travel-sec-travel-left').style.animationPlayState = 'running';
        document.querySelector('.travel-sec-travel-right').style.animationPlayState = 'running';
    }, 200);
});

// Trigger animation on load
window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.travel-sec-travel-left').style.opacity = '1';
    document.querySelector('.travel-sec-travel-right').style.opacity = '1';
});


// Footer columns reveal
document.addEventListener("DOMContentLoaded", () => {
  const cols = document.querySelectorAll(".fade-col");

  function revealOnScroll() {
    cols.forEach((col, index) => {
      const rect = col.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        if (window.innerWidth <= 768) {
          col.classList.add("show"); // mobile: animate immediately
        } else {
          setTimeout(() => col.classList.add("show"), index * 200);
        }
      } else {
        col.classList.remove("show");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("resize", revealOnScroll);
  revealOnScroll();
});

// Auto-close nav when link is clicked (mobile only)
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      nav.classList.remove("active");
      hamburger.classList.remove("active");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".newsletter"); 
  if (!form) return;

  const emailInput = form.querySelector("input[type='email']");
  const btn = form.querySelector("button");

  // Newsletter base styles via JS
  form.style.display = "flex";
  form.style.gap = "8px";
  emailInput.style.flex = "1";
  emailInput.style.padding = "10px";
  emailInput.style.border = "2px solid #ff9f1c";
  emailInput.style.borderRadius = "6px";
  emailInput.style.outline = "none";

  btn.style.background = "#ff9f1c";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.padding = "10px 16px";
  btn.style.borderRadius = "6px";
  btn.style.cursor = "pointer";
  btn.style.transition = "0.3s";

  btn.addEventListener("mouseover", () => btn.style.background = "#82b400");
  btn.addEventListener("mouseout", () => btn.style.background = "#ff9f1c");

  // Create toast container (top-right)
  const toastContainer = document.createElement("div");
  toastContainer.style.position = "fixed";
  toastContainer.style.top = "20px";
  toastContainer.style.right = "20px";
  toastContainer.style.zIndex = "9999";
  document.body.appendChild(toastContainer);

  // Subscribe button click
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    if (!email) {
      showToast("⚠ Please enter your email.", "#ff9f1c"); 
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("❌ Invalid email format.", "#ff9f1c");
      return;
    }

    showToast("✅ You’re subscribed! 🎉", "#82b400");
    emailInput.value = "";
  });

  // Toast function
  function showToast(message, color) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.background = "white";
    toast.style.color = "#333";
    toast.style.borderLeft = `5px solid ${color}`;
    toast.style.padding = "10px 18px";
    toast.style.marginTop = "10px";
    toast.style.borderRadius = "8px";
    toast.style.fontSize = "14px";
    toast.style.boxShadow = "0 4px 10px rgba(0,0,0,0.15)";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    toast.style.transform = "translateY(-10px)";
    toastContainer.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    }, 100);

    // Remove after 3s
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-10px)";
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  }

  // ✅ Responsiveness via JS
  function makeResponsive() {
    if (window.innerWidth <= 600) {
      form.style.flexDirection = "column";
      emailInput.style.width = "100%";
      emailInput.style.marginBottom = "8px";
      btn.style.width = "100%";
    } else {
      form.style.flexDirection = "row";
      emailInput.style.width = "auto";
      btn.style.width = "auto";
      emailInput.style.marginBottom = "0";
    }
  }

  window.addEventListener("resize", makeResponsive);
  makeResponsive(); // run on load
});


