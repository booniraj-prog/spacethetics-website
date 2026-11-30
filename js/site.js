/* SpaceTheTics — shared header/footer + page interactions */
(function () {
  const PHONE = "919900655100";
  const page = document.body.dataset.page || "";
  const NAV = [
    ["index.html", "Home", "home"],
    ["about.html", "About Us", "about"],
    ["products.html", "Products", "products"],
    ["services.html", "Our Services", "services"],
    ["gallery.html", "Gallery", "gallery"],
    ["blogs.html", "Blogs", "blogs"],
    ["contact.html", "Contact Us", "contact"],
  ];
  // TODO: add the LinkedIn URL when available
  const SOCIAL = {
    linkedin: "#",
    facebook: "https://www.facebook.com/profile.php?id=61566473002366",
    instagram: "https://www.instagram.com/_spacethetics_/",
  };

  const ICON = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2S12.8 13.5 12.8 15.1V21H9z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    wa: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 15 6-6 6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/></svg>',
  };

  const socialHTML = Object.keys(SOCIAL)
    .map((k) => `<a href="${SOCIAL[k]}" aria-label="${k}" target="_blank" rel="noopener">${ICON[k]}</a>`)
    .join("");

  // ---------- Header ----------
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="topbar"><div class="container">
        <span class="tb-hide">${ICON.pin}Showroom: Malleshwaram, Bangalore</span>
        <a href="tel:+${PHONE}">${ICON.phone}+91 9900 655 100</a>
        <a class="tb-mail" href="mailto:manoj.gilada@spacethetics.co.in">${ICON.mail}manoj.gilada@spacethetics.co.in</a>
        <div class="tb-right">
          <span class="tb-hide" style="color:#888">Stay Connected</span>
          <div class="tb-social">${socialHTML}</div>
          <a class="tb-cta" href="contact.html">Get Free Quote</a>
        </div>
      </div></div>
      <div class="container nav-wrap">
        <a class="brand" href="index.html"><img src="images/logo.png" alt="SpaceTheTics — adding elan to your space"></a>
        <nav class="nav" aria-label="Main">${NAV.map(([h, t, k]) => `<a href="${h}"${k === page ? ' class="active"' : ""}>${t}</a>`).join("")}</nav>
        <a class="head-call" href="tel:+${PHONE}"><span class="ic">${ICON.phone}</span><span><small>Call us anytime</small><b>+91 9900 655 100</b></span></a>
        <button class="burger" aria-label="Menu" aria-expanded="false">${ICON.menu}</button>
      </div>`;
    const burger = header.querySelector(".burger");
    burger.addEventListener("click", () => {
      const open = header.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
    const onScroll = () => header.classList.toggle("solid", window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ---------- Footer ----------
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="subscribe"><div class="container">
        <h3>Book a <b>Free Site Visit</b> &amp; Product Samples</h3>
        <form class="js-form" novalidate>
          <input name="phone" type="tel" placeholder="Your phone number" aria-label="Your phone number" required>
          <button type="submit">Call Me Back</button>
          <div class="form-ok">Thank you — we'll call you within 2 business hours.</div>
        </form>
      </div></div>
      <div class="footer">
        <div class="container cols">
          <div>
            <img class="logo-dark" src="images/logo-dark.png" alt="SpaceTheTics">
            <p>Premium interior products and end-to-end execution across India. A sister concern of Mantri Developers — delivering spaces that look exceptional and feel even better.</p>
            <div class="f-social">${socialHTML}</div>
          </div>
          <div><h4>Quick Links</h4><ul class="arrows">
            <li><a href="index.html">Home</a></li><li><a href="about.html">About Us</a></li>
            <li><a href="products.html">Products</a></li><li><a href="services.html">Our Services</a></li>
            <li><a href="gallery.html">Gallery</a></li><li><a href="blogs.html">Blogs</a></li>
            <li><a href="faq.html">FAQs</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>
          <div><h4>Our Services</h4><ul class="arrows">
            <li><a href="services.html">Turnkey Commercial Interiors</a></li>
            <li><a href="services.html">Residential Interior Solutions</a></li>
            <li><a href="services.html">Commercial Product Supply</a></li>
            <li><a href="services.html">Design Consultation</a></li>
            <li><a href="services.html">Retail Store Fit-out</a></li>
            <li><a href="services.html">Hospitality Interiors</a></li></ul></div>
          <div><h4>Our Address</h4><ul class="contact">
            <li>${ICON.pin}<span>G.R. Arcade, 223, 14th Cross, Sampige Road, Malleshwaram, 4th Floor, Bangalore 560 003</span></li>
            <li>${ICON.phone}<a href="tel:+${PHONE}"><b>+91 9900 655 100</b></a></li>
            <li>${ICON.mail}<a href="mailto:manoj.gilada@spacethetics.co.in">manoj.gilada@spacethetics.co.in</a></li>
            <li>${ICON.clock}<span>Mon – Sat: 10:00 AM – 6:30 PM<br>Sunday: By appointment</span></li></ul></div>
        </div>
        <div class="copy"><div class="container">
          <span>© ${new Date().getFullYear()} <b>SpaceTheTics</b>. All Rights Reserved.</span>
          <nav><a href="index.html">Home</a><a href="#">Terms &amp; Conditions</a><a href="privacy.html">Privacy Policy</a></nav>
        </div></div>
      </div>`;
  }

  // ---------- WhatsApp float, progress, back-to-top ----------
  document.body.insertAdjacentHTML(
    "beforeend",
    `<a class="wa-float" href="https://wa.me/${PHONE}?text=${encodeURIComponent("Hi SpaceTheTics, I'd like to know more about your products.")}" target="_blank" rel="noopener">${ICON.wa}<span>How Can I Help You ?</span></a><div class="progress"></div><button class="to-top" aria-label="Back to top">${ICON.up}</button>`
  );
  const bar = document.querySelector(".progress");
  const toTop = document.querySelector(".to-top");
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  const onProg = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    toTop.classList.toggle("show", scrollY > 600);
  };
  window.addEventListener("scroll", onProg, { passive: true });

  // ---------- Hero slider ----------
  document.querySelectorAll("[data-hero]").forEach((h) => {
    const slides = h.querySelectorAll(".hslide");
    h.insertAdjacentHTML("beforeend", `<button class="h-arrow prev" aria-label="Previous slide">${ICON.left}</button><button class="h-arrow next" aria-label="Next slide">${ICON.right}</button><div class="h-dots"></div>`);
    const dots = h.querySelector(".h-dots");
    let i = 0, t;
    slides.forEach((_, n) => dots.insertAdjacentHTML("beforeend", `<button aria-label="Slide ${n + 1}"></button>`));
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("active", k === i));
      dots.querySelectorAll("button").forEach((d, k) => d.classList.toggle("active", k === i));
    };
    const auto = () => { clearInterval(t); t = setInterval(() => go(i + 1), 7000); };
    h.querySelector(".prev").addEventListener("click", () => { go(i - 1); auto(); });
    h.querySelector(".next").addEventListener("click", () => { go(i + 1); auto(); });
    dots.querySelectorAll("button").forEach((d, k) => d.addEventListener("click", () => { go(k); auto(); }));
    go(0); auto();
  });

  // ---------- Count-up numbers ----------
  const cio = "IntersectionObserver" in window && new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / 1600, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach((el) => {
    if (cio) cio.observe(el); else el.textContent = el.dataset.count + (el.dataset.suffix || "");
  });

  // ---------- Reveal on scroll ----------
  const io = "IntersectionObserver" in window && new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  // ---------- Industries switcher ----------
  document.querySelectorAll("[data-industries]").forEach((wrap) => {
    const btns = wrap.querySelectorAll(".ind-list button");
    const img = wrap.querySelector(".ind-panel img");
    const txt = wrap.querySelector(".ind-panel p");
    const pick = (b) => {
      btns.forEach((x) => x.classList.toggle("active", x === b));
      img.style.opacity = 0;
      setTimeout(() => { img.src = b.dataset.img; img.alt = b.dataset.alt; img.style.opacity = 1; }, 150);
      txt.textContent = b.dataset.text;
    };
    btns.forEach((b) => { b.addEventListener("mouseenter", () => pick(b)); b.addEventListener("click", () => pick(b)); });
  });

  // ---------- Testimonial slider ----------
  document.querySelectorAll("[data-slider]").forEach((s) => {
    const slides = s.querySelectorAll(".t-slide");
    const dots = s.querySelector(".dots");
    let i = 0, timer;
    slides.forEach((_, n) => dots.insertAdjacentHTML("beforeend", `<button aria-label="Testimonial ${n + 1}"></button>`));
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((x, k) => x.classList.toggle("active", k === i));
      dots.querySelectorAll("button").forEach((x, k) => x.classList.toggle("active", k === i));
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
    dots.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => { go(k); auto(); }));
    go(0); auto();
  });

  // ---------- Generic filter (tabs) ----------
  document.querySelectorAll("[data-filter]").forEach((bar) => {
    const target = document.querySelector(bar.dataset.filter);
    bar.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        bar.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
        const f = b.dataset.f;
        target.querySelectorAll("[data-cat]").forEach((el) => {
          el.classList.toggle("hide", f !== "all" && !el.dataset.cat.split(" ").includes(f));
        });
        target.querySelectorAll("[data-group]").forEach((g) => {
          g.style.display = g.querySelector("[data-cat]:not(.hide)") ? "" : "none";
        });
      })
    );
  });
  // pre-select a filter from the URL hash, e.g. products.html#panels
  if (location.hash) {
    const b = document.querySelector(`[data-filter] button[data-f="${location.hash.slice(1)}"]`);
    if (b) b.click();
  }

  // ---------- Product "read more" ----------
  document.querySelectorAll(".prod-card .more").forEach((m) =>
    m.addEventListener("click", () => {
      const c = m.closest(".prod-card");
      m.textContent = c.classList.toggle("open") ? "Read less" : "Read more";
    })
  );

  // ---------- Forms: validate, then hand off to WhatsApp ----------
  document.querySelectorAll(".js-form").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = [...f.querySelectorAll("[required]")].find((x) => !x.value.trim());
      if (bad) { bad.focus(); bad.reportValidity && bad.setCustomValidity("Please fill this in"); bad.reportValidity(); bad.setCustomValidity(""); return; }
      const data = new FormData(f);
      const lines = [...data.entries()].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      // No backend yet: open WhatsApp with the enquiry pre-filled.
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent("New website enquiry\n" + lines.join("\n"))}`, "_blank", "noopener");
      const ok = f.querySelector(".form-ok");
      if (ok) ok.classList.add("show");
      f.reset();
    })
  );
})();
