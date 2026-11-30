(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var menuToggle = document.getElementById("allPagesToggle");
    var menuPanel = document.getElementById("allPagesMenu");

    function setMenuOpen(isOpen) {
      if (!menuToggle || !menuPanel) {
        return;
      }
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuPanel.hidden = !isOpen;
    }

    if (menuToggle && menuPanel) {
      menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        setMenuOpen(menuPanel.hidden);
      });

      document.addEventListener("click", function (event) {
        if (!menuPanel.hidden && !menuPanel.contains(event.target) && !menuToggle.contains(event.target)) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !menuPanel.hidden) {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });
    }

    var filterButtons = document.querySelectorAll(".filter-chip[data-filter]");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".gallery-card"));
    var loadMoreBtn = document.getElementById("loadMoreBtn");

    var lightbox = document.getElementById("galleryLightbox");
    var lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
    var lightboxImage = document.getElementById("lightboxImage");
    var lightboxVideo = document.getElementById("lightboxVideo");
    var lightboxTitle = document.getElementById("lightboxTitle");
    var lightboxDesc = document.getElementById("lightboxDesc");
    var lightboxTypeBadge = document.getElementById("lightboxTypeBadge");

    var INITIAL_LIMIT = 6;
    var activeFilter = "all";
    var showAllMatching = false;
    var lastFocusedCard = null;

    function renderGallery() {
      var matchingCards = cards.filter(function (card) {
        var cardType = card.getAttribute("data-type");
        return activeFilter === "all" || cardType === activeFilter;
      });

      cards.forEach(function (card) {
        card.classList.add("d-none");
      });

      var limit = showAllMatching ? matchingCards.length : INITIAL_LIMIT;
      matchingCards.forEach(function (card, index) {
        if (index < limit) {
          card.classList.remove("d-none");
        }
      });

      if (loadMoreBtn) {
        if (matchingCards.length > limit) {
          loadMoreBtn.classList.remove("d-none");
        } else {
          loadMoreBtn.classList.add("d-none");
        }
      }
    }

    function openLightbox(card) {
      if (!lightbox) {
        return;
      }

      lastFocusedCard = card;

      var type = card.getAttribute("data-type") || "photo";
      var src = card.getAttribute("data-src") || "";
      var title = card.getAttribute("data-title") || "";
      var description = card.getAttribute("data-description") || "";

      if (lightboxTitle) {
        lightboxTitle.textContent = title;
      }
      if (lightboxDesc) {
        lightboxDesc.textContent = description;
      }
      if (lightboxTypeBadge) {
        lightboxTypeBadge.textContent = type.toUpperCase();
        lightboxTypeBadge.classList.toggle("media-badge-video", type === "video");
      }

      if (type === "video") {
        if (lightboxImage) {
          lightboxImage.classList.add("d-none");
          lightboxImage.removeAttribute("src");
        }
        if (lightboxVideo) {
          lightboxVideo.classList.remove("d-none");
          lightboxVideo.src = src;
          lightboxVideo.currentTime = 0;
          lightboxVideo.play().catch(function () {
            // Autoplay may be blocked by browser policy; controls remain available.
          });
        }
      } else {
        if (lightboxVideo) {
          lightboxVideo.pause();
          lightboxVideo.currentTime = 0;
          lightboxVideo.removeAttribute("src");
          lightboxVideo.load();
          lightboxVideo.classList.add("d-none");
        }
        if (lightboxImage) {
          lightboxImage.src = src;
          lightboxImage.alt = title;
          lightboxImage.classList.remove("d-none");
        }
      }

      lightbox.classList.remove("d-none");
      document.body.style.overflow = "hidden";
      if (lightboxCloseBtn) {
        lightboxCloseBtn.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox || lightbox.classList.contains("d-none")) {
        return;
      }

      if (lightboxVideo) {
        lightboxVideo.pause();
        lightboxVideo.currentTime = 0;
        lightboxVideo.removeAttribute("src");
        lightboxVideo.load();
        lightboxVideo.classList.add("d-none");
      }

      if (lightboxImage) {
        lightboxImage.classList.add("d-none");
        lightboxImage.removeAttribute("src");
      }

      lightbox.classList.add("d-none");
      document.body.style.overflow = "";

      if (lastFocusedCard) {
        lastFocusedCard.focus();
        lastFocusedCard = null;
      }
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter") || "all";
        showAllMatching = false;

        filterButtons.forEach(function (btn) {
          var isSelected = btn === button;
          btn.classList.toggle("active", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
        });

        renderGallery();
      });
    });

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        showAllMatching = true;
        renderGallery();
      });
    }

    cards.forEach(function (card) {
      card.addEventListener("click", function () {
        openLightbox(card);
      });

      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(card);
        }
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
    }

    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeLightbox();
      }
    });

    renderGallery();
  });
})();
