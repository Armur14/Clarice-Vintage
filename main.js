document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     STICKY NAVBAR SCROLLED STATE
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check initial state on load

  /* ==========================================================================
     MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  
  // Create backdrop element dynamically
  const backdrop = document.createElement('div');
  backdrop.className = 'drawer-backdrop';
  document.body.appendChild(backdrop);

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  mobileToggle.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Close drawer when link is clicked
  const drawerLinks = document.querySelectorAll('.drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  /* ==========================================================================
     SMOOTH SCROLLING FOR LINK ANCHORS
     ========================================================================== */
  const scrollLinks = document.querySelectorAll('a[href^="#"]');
  scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Let sticky header padding-top handle offset
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* ==========================================================================
     GALLERY CATEGORY FILTER
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active state on buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.dataset.filter;

      galleryItems.forEach(item => {
        const itemCategory = item.dataset.category;

        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          
          // Re-trigger the fade/slide-in animation on show
          item.style.animation = 'none';
          item.offsetHeight; // Force reflow
          item.style.animation = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================================================
     TABS TO ACCORDION SWAP (INFO SECTION)
     ========================================================================== */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  const tabPanels = document.querySelectorAll('.tab-panel');

  // Desktop Tab Switcher
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.dataset.tab;

      // Update buttons
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      // Update panels and accordion states
      tabPanels.forEach(panel => {
        const isTarget = panel.id === `panel-${targetTab}`;
        panel.classList.toggle('active', isTarget);
        
        const header = panel.querySelector('.accordion-header');
        if (header) {
          header.setAttribute('aria-expanded', isTarget ? 'true' : 'false');
        }
      });
    });
  });

  // Mobile Accordion Switcher
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parentPanel = header.parentElement;
      const isAlreadyActive = parentPanel.classList.contains('active');

      // Close all panels
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        const h = panel.querySelector('.accordion-header');
        if (h) h.setAttribute('aria-expanded', 'false');
      });

      // If it wasn't active, activate it
      if (!isAlreadyActive) {
        parentPanel.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
        
        // Update desktop tab buttons to align with the active accordion panel
        const tabName = parentPanel.id.replace('panel-', '');
        tabButtons.forEach(btn => {
          const isActive = btn.dataset.tab === tabName;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        // Scroll header into view smoothly on mobile if it moves off-screen
        setTimeout(() => {
          header.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);
      } else {
        // If everything is closed, make sure desktop tab buttons are cleared of active state
        tabButtons.forEach(btn => {
          btn.classList.remove('active');
          btn.setAttribute('aria-selected', 'false');
        });
      }
    });
  });

  /* ==========================================================================
     LIGHTBOX PHOTO VIEWER
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentVisibleItems = [];
  let currentIndex = 0;

  // Open lightbox
  const openLightbox = (itemIndex) => {
    // Determine currently visible items based on filter choice
    currentVisibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    currentIndex = itemIndex;

    updateLightboxContent();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop background scrolls
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const updateLightboxContent = () => {
    const activeItem = currentVisibleItems[currentIndex];
    if (!activeItem) return;

    const img = activeItem.querySelector('img');
    const title = activeItem.dataset.title;
    const category = activeItem.dataset.category;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = title;
    lightboxCategory.textContent = category;
  };

  const showNextImage = () => {
    if (currentVisibleItems.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentVisibleItems.length;
    updateLightboxContent();
  };

  const showPrevImage = () => {
    if (currentVisibleItems.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentVisibleItems.length) % currentVisibleItems.length;
    updateLightboxContent();
  };

  // Attach click events to gallery items
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      // Find the index of this item in the currently visible items list
      currentVisibleItems = Array.from(galleryItems).filter(i => i.style.display !== 'none');
      const idx = currentVisibleItems.indexOf(item);
      if (idx !== -1) {
        openLightbox(idx);
      }
    });
  });

  // Lightbox navigation clicks
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextImage();
  });
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showPrevImage();
  });

  // Clicking outside of the image closes the lightbox
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNextImage();
    } else if (e.key === 'ArrowLeft') {
      showPrevImage();
    }
  });

  // Mobile swipe support for lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  const handleSwipe = () => {
    const threshold = 50; // swipe minimum distance in pixels
    if (touchEndX < touchStartX - threshold) {
      showNextImage(); // Swiped left
    }
    if (touchEndX > touchStartX + threshold) {
      showPrevImage(); // Swiped right
    }
  };

});
