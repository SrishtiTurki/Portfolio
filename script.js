document.addEventListener("DOMContentLoaded", () => {

    /* ============ 1. Mobile Menu Toggle ============ */
    const menuBtn  = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuIcon = document.getElementById("menu-icon");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuIcon.className = isOpen ? "fas fa-times" : "fas fa-bars";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuIcon.className = "fas fa-bars";
        });
    });

    /* ============ 2. Scroll-Spy Active Nav Link ============ */
    const sections = document.querySelectorAll("section[id], header[id]");
    const navAnchors = document.querySelectorAll(".nav-link");

    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navAnchors.forEach(a => {
                    a.classList.toggle(
                        "active-link",
                        a.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(sec => spyObserver.observe(sec));

    /* ============ 3. Project Filtering ============ */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards  = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active-filter"));
            button.classList.add("active-filter");

            const filterValue = button.getAttribute("data-filter");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                const show = filterValue === "all" || cardCategory === filterValue;

                if (show) {
                    card.classList.remove("hidden");
                    requestAnimationFrame(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    });
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    setTimeout(() => card.classList.add("hidden"), 300);
                }
            });
        });
    });

    /* ============ 4. Reveal-on-Scroll Animations ============ */
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach(el => revealObserver.observe(el));

    /* ============ 5. Animated Skill Bars ============ */
    const skillBars = document.querySelectorAll(".skill-bar-fill");
    const skillObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.getAttribute("data-level") + "%";
                obs.unobserve(bar);
            }
        });
    }, { threshold: 0.4 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    /* ============ 6. Back to Top Button ============ */
    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.classList.toggle("show", window.scrollY > 400);
        });
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ============ 7. Contact Form (mailto + toast) ============ */
    const contactForm = document.getElementById("contact-form");
    const toast = document.getElementById("toast");

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
    }

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name    = document.getElementById("contact-name").value.trim();
            const email   = document.getElementById("contact-email").value.trim();
            const message = document.getElementById("contact-message").value.trim();

            if (!name || !email || !message) {
                showToast("Please fill in all fields 🌿");
                return;
            }

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
            window.location.href = `mailto:srishtiturki@gmail.com?subject=${subject}&body=${body}`;

            showToast("Opening your mail client... 🌱");
            contactForm.reset();
        });
    }

    /* ============ 8. Fun Console Seed ============ */
    console.log(
        "%c🌱 Srishti Turki - Virtual Herbal Garden Activated!",
        "color: #2D5A27; font-size: 16px; font-weight: bold;"
    );
});