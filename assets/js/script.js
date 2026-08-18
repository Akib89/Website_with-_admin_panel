function trackVisitor() {
  const configuredBase = window.DMD_API_BASE_URL?.replace(/\/$/, "");
  const apiBases = [
    configuredBase,
    location.protocol.startsWith("http") ? location.origin.replace(/\/$/, "") : null,
    "http://127.0.0.1:8002",
  ].filter((value, index, values) => value && values.indexOf(value) === index);

  let visitorKey = localStorage.getItem("dmd_visitor_key");
  if (!visitorKey) {
    visitorKey = window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    localStorage.setItem("dmd_visitor_key", visitorKey);
  }

  const sessionKey = `dmd_visit_tracked_${new Date().toISOString().slice(0, 10)}`;
  if (sessionStorage.getItem(sessionKey)) return;

  const payload = JSON.stringify({ visitor_key: visitorKey, path: `${location.pathname}${location.search}` });
  const send = async () => {
    for (const base of apiBases) {
      try {
        const response = await fetch(`${base}/api/visits`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
        });
        if (response.ok) {
          sessionStorage.setItem(sessionKey, "1");
          return;
        }
      } catch {}
    }
  };

  send();
}
$(document).ready(function () {
  trackVisitor();
  $("#header-container").load("header.html");
  $("#footer-container").load("footer.html");
  $("#banner-container").load("banner.html");

  function revealScrollItems() {
    document.querySelectorAll(".scroll-reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 100) {
        el.classList.add("visible");
      }
    });
  }

  function animateOnScroll() {
    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight - 50) {
        el.classList.add("active");
      }
    });
  }

  revealScrollItems();
  animateOnScroll();
  window.addEventListener("scroll", revealScrollItems);
  window.addEventListener("scroll", animateOnScroll);

  if (typeof Swiper !== "undefined" && document.querySelector(".partners-swiper")) {
    new Swiper(".partners-swiper", {
      slidesPerView: 4,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      breakpoints: {
        992: { slidesPerView: 4, spaceBetween: 30 },
        768: { slidesPerView: 3, spaceBetween: 20 },
        576: { slidesPerView: 2, spaceBetween: 15 },
        0: { slidesPerView: 2, spaceBetween: 10 },
      },
    });
  }


});
