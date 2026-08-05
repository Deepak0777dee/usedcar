document.addEventListener('DOMContentLoaded', () => {
  // Page Loader
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => {
        loader.style.display = 'none';
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      }, 800);
    }, 1500);
  }

  // Custom Premium Cursor
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  const cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor-dot';
  document.body.appendChild(cursor);
  document.body.appendChild(cursorDot);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, input, select, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Sticky Navbar
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Active Link Highlight
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // GSAP Animations
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Standard reveal
    const reveals = gsap.utils.toArray('.gsap-reveal');
    reveals.forEach(reveal => {
      gsap.fromTo(reveal, 
        { y: 50, opacity: 0 },
        {
          y: 0, 
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: reveal,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Horizontal Scroll Section (if it exists)
    const horizontalContainer = document.querySelector('.horizontal-scroll-container');
    if (horizontalContainer) {
      const wrapper = document.querySelector('.horizontal-scroll-wrapper');
      
      // Calculate how far to move the wrapper. We need to move it by its total width minus the viewport width.
      let moveAmount = () => -(wrapper.scrollWidth - window.innerWidth);
      
      gsap.to(wrapper, {
        x: moveAmount,
        ease: "none",
        scrollTrigger: {
          trigger: horizontalContainer,
          pin: true,
          scrub: 1, // Smooth scrubbing
          end: () => "+=" + (wrapper.scrollWidth - window.innerWidth),
          invalidateOnRefresh: true
        }
      });
    }

    // Number counters (for stats)
    const counters = document.querySelectorAll('.stat-counter');
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2; // seconds
      
      gsap.to(counter, {
        scrollTrigger: {
          trigger: counter,
          start: 'top 90%',
          once: true
        },
        innerHTML: target,
        duration: duration,
        ease: 'power2.out',
        snap: { innerHTML: 1 },
        onUpdate: function() {
          // Format with prefix/suffix and handle decimals if original target was float
          const val = Number(this.targets()[0].innerHTML);
          counter.innerHTML = prefix + (Number.isInteger(target) ? val : val.toFixed(1)) + suffix;
        }
      });
    });

    // Staggered lists/cards
    const staggerGroups = document.querySelectorAll('.gsap-stagger-group');
    staggerGroups.forEach(group => {
      const items = group.children;
      gsap.fromTo(items, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
    
    // Refresh ScrollTrigger after fonts/images load
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  }
});
