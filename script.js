
document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // 1. TYPING ANIMATION
  // =====================================

  const titles = [
    "Data Analyst",
    "Python Developer",
    "Software Developer",
    "IT Professional"
  ];

  const typedEl = document.getElementById("typed");

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (typedEl && !reduceMotion) {

    let titleIndex = 0;
    let charIndex = titles[0].length;
    let deleting = true;

    function type() {

      const word = titles[titleIndex];

      charIndex += deleting ? -1 : 1;

      typedEl.textContent = word.slice(0, charIndex);

      let delay = deleting ? 45 : 90;

      if (!deleting && charIndex === word.length) {

        deleting = true;
        delay = 1800;

      } else if (deleting && charIndex === 0) {

        deleting = false;

        titleIndex = (titleIndex + 1) % titles.length;

        delay = 400;

      }

      setTimeout(type, delay);
    }

    setTimeout(type, 1800);
  }


  // =====================================
  // 2. MOBILE NAVIGATION MENU
  // =====================================

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {

    navToggle.addEventListener("click", function () {

      const isOpen = navToggle.getAttribute("aria-expanded") === "true";

      navToggle.setAttribute("aria-expanded", String(!isOpen));

      navLinks.classList.toggle("active");

    });

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (link) {

      link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        navToggle.setAttribute("aria-expanded", "false");

      });

    });

  }


  // =====================================
  // 3. SCROLL REVEAL ANIMATION
  // =====================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.15
      }
    );

    revealElements.forEach(function (element) {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {

      element.classList.add("visible");

    });

  }


  // =====================================
  // 4. ACTIVE NAVIGATION HIGHLIGHT
  // =====================================

  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navItems.forEach(function (link) {

              link.classList.remove("active");

              if (link.getAttribute("href") === "#" + currentId) {

                link.classList.add("active");

              }

            });

          }

        });

      },
      {
        threshold: 0.4
      }
    );

    sections.forEach(function (section) {

      sectionObserver.observe(section);

    });

  }


 
  // =====================================
  // 5. FLOATING SKILLS ANIMATION
  // =====================================

  if (!reduceMotion) {

    const skillItems = document.querySelectorAll(
      "#skills .chips li"
    );

    skillItems.forEach(function (item, index) {

      item.style.display = "inline-block";
      item.style.animation = "floatSkill 3s ease-in-out infinite";
      item.style.animationDelay = (index * 0.2) + "s";
      item.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";

      item.addEventListener("mouseenter", function () {
        item.style.animationPlayState = "paused";
        item.style.transform = "translateY(-8px) scale(1.08)";
        item.style.boxShadow = "0 8px 20px rgba(0, 220, 255, 0.2)";
      });

      item.addEventListener("mouseleave", function () {
        item.style.animationPlayState = "running";
        item.style.transform = "";
        item.style.boxShadow = "";
      });

    });

    const floatingStyle = document.createElement("style");

    floatingStyle.textContent = `
      @keyframes floatSkill {
        0%, 100% {
          transform: translateY(0);
        }

        50% {
          transform: translateY(-7px);
        }
      }
    `;

    document.head.appendChild(floatingStyle);

  }

  // =====================================
  // 6. CONTACT FORM
  // =====================================

  const contactForm = document.getElementById("contact-form");

  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

      event.preventDefault();

      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      const originalText = submitButton.textContent;

      submitButton.disabled = true;

      submitButton.textContent = "Sending...";

      formStatus.textContent = "";

      try {

        const response = await fetch(contactForm.action, {

          method: "POST",

          body: new FormData(contactForm),

          headers: {
            "Accept": "application/json"
          }

        });

        if (response.ok) {

          formStatus.textContent = "Message sent successfully!";

          contactForm.reset();

        } else {

          formStatus.textContent =
            "Unable to send message. Please try again.";

        }

      } catch (error) {

        formStatus.textContent =
          "Something went wrong. Please try again.";

      } finally {

        submitButton.disabled = false;

        submitButton.textContent = originalText;

      }

    });

  }


  // =====================================
  // 7. FOOTER CURRENT YEAR
  // =====================================

  const footerText = document.querySelector(".footer p");

  if (footerText) {

    footerText.textContent =
      "© " + new Date().getFullYear() +
      " Elakkiya S. All Rights Reserved.";

  }

});
