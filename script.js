document.addEventListener("DOMContentLoaded", () => {
  // Circular transparent favicon from logo.png
  const faviconLink = document.querySelector('link[rel="icon"]');
  if (faviconLink) {
    const img = new Image();
    img.onload = () => {
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, 0, 0, size, size);
      faviconLink.href = canvas.toDataURL("image/png");
    };
    img.src = "assets/logo.png";
  }

  // Academic Approach 3-second image slideshow
  const approachSlideshow = document.getElementById("approachSlideshow");
  if (approachSlideshow) {
    const slides = [
      "assets/gallery/ACADEMIC-APPROACH.webp",
      "assets/gallery/ACADEMIC-APPROACH1.webp",
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % slides.length;
      approachSlideshow.src = slides[idx];
    }, 3000);
  }

  // Current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Image Lightbox Modal
  const imageModal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const closeImageModal = document.getElementById("closeImageModal");

  document.querySelectorAll(".gallery-item[data-src], .featured-banner-card[data-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalImg.src = btn.getAttribute("data-src");
      imageModal.classList.add("open");
      imageModal.setAttribute("aria-hidden", "false");
    });
  });

  if (closeImageModal && imageModal) {
    closeImageModal.addEventListener("click", () => {
      imageModal.classList.remove("open");
      imageModal.setAttribute("aria-hidden", "true");
    });
    imageModal.addEventListener("click", (e) => {
      if (e.target === imageModal) {
        imageModal.classList.remove("open");
        imageModal.setAttribute("aria-hidden", "true");
      }
    });
  }

  // Video Modal
  const videoModal = document.getElementById("videoModal");
  const campusVideo = document.getElementById("campusVideo");
  const closeVideoModal = document.getElementById("closeVideoModal");
  const openVideoBtns = [
    document.getElementById("openVideoModal"),
    document.getElementById("openVideoCard"),
  ].filter(Boolean);

  openVideoBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      videoModal.classList.add("open");
      videoModal.setAttribute("aria-hidden", "false");
      campusVideo.play().catch(() => {});
    });
  });

  const stopVideo = () => {
    campusVideo.pause();
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
  };

  if (closeVideoModal && videoModal) {
    closeVideoModal.addEventListener("click", stopVideo);
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) stopVideo();
    });
  }

  // Enquiry Form
  const enquireForm = document.getElementById("enquireForm");
  const formStatus = document.getElementById("formStatus");
  if (enquireForm && formStatus) {
    enquireForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formStatus.textContent =
        "Thank you for your enquiry! Please call +91 96636 31780 or +91 78995 57918 for immediate admission assistance.";
      enquireForm.reset();
    });
  }
});
