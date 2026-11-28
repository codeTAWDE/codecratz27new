/**
 * CODECRATZ '27 — MASTER APPLICATION CONTROLLER
 * High-performance, vanilla JavaScript engine powering:
 * - 2.2s Guaranteed preloader with animated progress bar
 * - Permanent sticky header & active nav section tracking
 * - Parallax timeline animation with dynamic spine tracer & accordion expansion
 * - IIT Bombay style scroll-driven Glimpse video scaling & side image reveals
 * - 3D sponsor card flipping (hover on PC, click on mobile)
 * - Winners modal showcase with photo, team, college, and problem track
 * - Problem statements interactive modal (2x2 grid)
 * - Dynamic transit guide switcher (3 clean points)
 * - Cinematic video player with autoplay observer & sleek controls
 * - Phone number clipboard copy with custom toast notice
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', initApp);

  function initApp() {
    initPreloader();
    initNavigation();
    initCountdown();
    initTimelineParallax();
    initProblemModal();
    initWinnerModal();
    initSponsorsFlip();
    initTransitTabs();
    initGlimpseVideo();
    initContactActions();
  }

  /* ==========================================================================
     01. MATRIX CYBER PRELOADER (C'O'DECRATZ'27)
     Electric Blue & Cyan Palette (No Green), Decoding Title, Multi-depth Rain
     ========================================================================== */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const canvas = document.getElementById('loader-matrix-canvas');
    const barFill = document.getElementById('loader-bar-fill');
    const titleEl = document.getElementById('loader-event-title');
    const taglineEl = document.getElementById('loader-tagline');
    const cursorEl = document.getElementById('loader-cursor');

    const totalDuration = 2400; // ~2.4s total cinematic preloader
    const startTime = performance.now();
    let animFrameId = null;
    let isFinished = false;

    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Target texts
    const targetTitle = "CODECRATZ'27";
    const targetTagline = "Create.Code.Conquer";
    const cyberChars = "010101<>/{}[];:=*+#%_!~^XCYBER";

    // ----------------------------------------------------
    // A. MATRIX CODE RAIN CANVAS SETUP (ELECTRIC BLUE & CYAN)
    // ----------------------------------------------------
    let ctx = null;
    let width = 0;
    let height = 0;
    let columns = [];
    const fontSize = 14;

    if (canvas && !prefersReducedMotion) {
      ctx = canvas.getContext('2d');
      const resizeCanvas = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const colCount = Math.floor(width / (fontSize * 1.3));
        columns = [];
        for (let i = 0; i < colCount; i++) {
          // 3 depth layers: 0 (far), 1 (mid), 2 (fore)
          const depth = Math.random() < 0.4 ? 0 : (Math.random() < 0.75 ? 1 : 2);
          columns.push({
            x: i * fontSize * 1.3,
            y: Math.random() * -100,
            speed: depth === 0 ? 0.9 + Math.random() * 0.8 : (depth === 1 ? 1.8 + Math.random() * 1.2 : 2.8 + Math.random() * 1.5),
            depth: depth,
            chars: []
          });
        }
      };

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      // Pre-fill canvas with dark midnight backdrop
      ctx.fillStyle = '#05070D';
      ctx.fillRect(0, 0, width, height);

      function renderMatrixRain() {
        if (isFinished) return;

        // Soft fading dark overlay for rain trails
        ctx.fillStyle = 'rgba(5, 7, 13, 0.22)';
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < columns.length; i++) {
          const col = columns[i];
          const char = cyberChars[Math.floor(Math.random() * cyberChars.length)];
          const yPos = col.y * fontSize;

          // Depth-based sizing, styling, and color palette
          if (col.depth === 0) {
            // Far distance: soft, dimmer blue
            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillStyle = 'rgba(30, 64, 175, 0.4)';
            ctx.fillText(char, col.x, yPos);
          } else if (col.depth === 1) {
            // Mid distance: vibrant cyan/blue
            ctx.font = '13px "JetBrains Mono", monospace';
            ctx.fillStyle = Math.random() < 0.15 ? 'rgba(192, 132, 252, 0.65)' : 'rgba(56, 189, 248, 0.65)';
            ctx.fillText(char, col.x, yPos);
          } else {
            // Foreground: luminous white-cyan head with electric cyan trail
            ctx.font = 'bold 15px "JetBrains Mono", monospace';
            // Glowing head
            ctx.fillStyle = '#FFFFFF';
            ctx.shadowColor = '#00F0FF';
            ctx.shadowBlur = 8;
            ctx.fillText(char, col.x, yPos);
            // Reset shadow blur
            ctx.shadowBlur = 0;
          }

          // Advance column drop
          col.y += col.speed * 0.28;

          // Reset column when it goes past screen bottom
          if (yPos > height && Math.random() > 0.96) {
            col.y = 0;
            col.speed = col.depth === 0 ? 0.9 + Math.random() * 0.8 : (col.depth === 1 ? 1.8 + Math.random() * 1.2 : 2.8 + Math.random() * 1.5);
          }
        }

        animFrameId = requestAnimationFrame(renderMatrixRain);
      }

      renderMatrixRain();
    }

    // ----------------------------------------------------
    // B. SYNCHRONIZED PHASES & TIMELINE LOOP
    // ----------------------------------------------------
    if (taglineEl) taglineEl.textContent = ''; // clear initially for typewriter

    function updatePreloaderTimeline(now) {
      if (isFinished) return;

      const elapsed = Math.min(now - startTime, totalDuration);
      const progress = prefersReducedMotion ? 1 : elapsed / totalDuration;

      // 1. Progress Bar Fill (0% to 100%)
      if (barFill) {
        barFill.style.width = `${Math.min(100, Math.round(progress * 100))}%`;
      }

      // 2. Title Scramble-to-Decode (0ms to 1350ms)
      if (titleEl) {
        const titleProgress = Math.min(1, elapsed / 1350);
        const settledCount = Math.floor(titleProgress * targetTitle.length);
        let displayStr = '';

        for (let i = 0; i < targetTitle.length; i++) {
          if (i < settledCount || titleProgress >= 1 || prefersReducedMotion) {
            displayStr += targetTitle[i];
          } else {
            // Scrambled random cyber glyph
            displayStr += cyberChars[Math.floor(Math.random() * cyberChars.length)];
          }
        }
        titleEl.textContent = displayStr;
      }

      // 3. Tagline Typewriter (900ms to 2000ms)
      if (taglineEl && elapsed > 900) {
        const taglineElapsed = elapsed - 900;
        const taglineDuration = 1100;
        const taglineProgress = Math.min(1, taglineElapsed / taglineDuration);
        const charCount = Math.floor(taglineProgress * targetTagline.length);
        taglineEl.textContent = targetTagline.substring(0, charCount);
      }

      // 4. Completion
      if (elapsed >= totalDuration) {
        finishPreloader();
        return;
      }

      requestAnimationFrame(updatePreloaderTimeline);
    }

    requestAnimationFrame(updatePreloaderTimeline);

    function finishPreloader() {
      if (isFinished) return;
      isFinished = true;

      // Ensure final visual states are 100% exact
      if (titleEl) titleEl.textContent = targetTitle;
      if (taglineEl) taglineEl.textContent = targetTagline;
      if (barFill) barFill.style.width = '100%';
      if (cursorEl) cursorEl.style.display = 'none';

      // Cancel canvas animation loop to free 100% CPU/GPU resources
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
      }

      // Smooth cinematic fade-out
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
          preloader.remove();
        }, 650);
      }, 150);
    }
  }

  /* ==========================================================================
     02. NAVIGATION BAR & ACTIVE SECTION TRACKING
     ========================================================================== */
  function initNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    if (mobileToggle && navMenu) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('open');
          mobileToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    function updateActiveNav() {
      const scrollY = window.scrollY + 120;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* ==========================================================================
     03. HACKATHON COUNTDOWN TIMER
     ========================================================================== */
  function initCountdown() {
    const targetDate = new Date('2026-12-15T11:00:00+05:30').getTime();
    const daysEl = document.getElementById('timer-days');
    const hoursEl = document.getElementById('timer-hours');
    const minsEl = document.getElementById('timer-mins');
    const secsEl = document.getElementById('timer-secs');

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    function padZero(num) {
      return num < 10 ? `0${num}` : num;
    }

    function update() {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      daysEl.textContent = padZero(days);
      hoursEl.textContent = padZero(hours);
      minsEl.textContent = padZero(minutes);
      secsEl.textContent = padZero(seconds);
    }

    update();
    setInterval(update, 1000);
  }

  /* ==========================================================================
     04. TIMELINE PARALLAX ANIMATION & ACCORDION (IIT E-Summit Style)
     ========================================================================== */
  function initTimelineParallax() {
    const timelineSection = document.getElementById('timeline');
    const spineFill = document.getElementById('timeline-spine-fill');
    const milestoneCards = document.querySelectorAll('.milestone-card');
    const parallaxOrbs = document.querySelectorAll('.timeline-parallax-bg [data-speed]');

    function onScroll() {
      if (!timelineSection) return;
      const rect = timelineSection.getBoundingClientRect();
      const sectionHeight = timelineSection.offsetHeight;
      const windowHeight = window.innerHeight;

      if (rect.top <= windowHeight && rect.bottom >= 0) {
        const scrollProgress = Math.min(
          Math.max((windowHeight - rect.top) / (sectionHeight + windowHeight * 0.4), 0),
          1
        );

        if (spineFill) {
          spineFill.style.height = `${scrollProgress * 100}%`;
        }

        parallaxOrbs.forEach((orb) => {
          const speed = parseFloat(orb.getAttribute('data-speed')) || 0.2;
          const translateY = (windowHeight - rect.top) * speed;
          orb.style.transform = `translateY(${translateY}px)`;
        });

        milestoneCards.forEach((card) => {
          const cardRect = card.getBoundingClientRect();
          if (cardRect.top < windowHeight * 0.65) {
            card.classList.add('active');
          } else {
            card.classList.remove('active');
          }
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    milestoneCards.forEach((card) => {
      const toggleBtn = card.querySelector('.milestone-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isExpanded = card.classList.toggle('expanded');
          toggleBtn.setAttribute('aria-expanded', String(isExpanded));
          const btnText = toggleBtn.querySelector('.btn-text');
          if (btnText) {
            btnText.textContent = isExpanded ? 'Close Details' : 'View Full Details';
          }
        });
      }
    });
  }



  
    /* ==========================================================================
     05. PROBLEM STATEMENTS MODAL CONTROLLER (BULLETPROOF CLICK HANDLER)
     ========================================================================== */
  function initProblemModal() {
    const modal = document.getElementById('problem-modal');
    if (!modal) return;

    let dynamicContent = document.getElementById('modal-dynamic-content');
    // Fallback: if modal-dynamic-content div is missing, use modal-body-block
    if (!dynamicContent) {
      dynamicContent = modal.querySelector('.modal-body-block');
    }

    const registerBtn = document.getElementById('modal-register-btn');
    const closeBtn = document.getElementById('modal-close');
    const bottomCloseBtn = document.getElementById('modal-bottom-close');

    // Individual Google Form links per Problem Statement
    const formLinks = {
      'PS-01': 'https://forms.gle/4SUvZV3XW7ZuRMXdA',
      'PS-02': 'https://forms.gle/4SUvZV3XW7ZuRMXdA',
      'PS-03': 'https://forms.gle/4SUvZV3XW7ZuRMXdA',
      'PS-04': 'https://forms.gle/4SUvZV3XW7ZuRMXdA'
    };

    // Color theme classes per Problem Statement
    const themeClasses = {
      'PS-01': 'modal-theme-cyan',
      'PS-02': 'modal-theme-purple',
      'PS-03': 'modal-theme-green',
      'PS-04': 'modal-theme-pink'
    };

    // Use event delegation on document so clicks on text/arrows always work
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.details-btn, [data-modal-target]');
      if (!btn) return;

      e.preventDefault();
      const problemId = btn.getAttribute('data-modal-target');
      if (!problemId) return;

      const template = document.getElementById(`tmpl-${problemId}`);
      if (!template) {
        console.warn(`Template tmpl-${problemId} not found in HTML!`);
        return;
      }

            // Set the main Problem Statement Title below the ₹10,000 Prize Pool badge
      const modalTitle = document.getElementById('modal-track-title');
      const card = btn.closest('.ps-card');
      const cardTitle = card ? card.querySelector('.ps-title') : null;
      if (modalTitle && cardTitle) {
        modalTitle.textContent = cardTitle.textContent.trim();
      }

      if (dynamicContent) {
        // Clone template content safely
        dynamicContent.innerHTML = '';
        dynamicContent.appendChild(template.content.cloneNode(true));
        
        // Set theme
        modal.classList.remove('modal-theme-cyan', 'modal-theme-purple', 'modal-theme-green', 'modal-theme-pink');
        if (themeClasses[problemId]) {
          modal.classList.add(themeClasses[problemId]);
        }

        // Set Google form link
        if (registerBtn && formLinks[problemId]) {
          registerBtn.href = formLinks[problemId];
        }

                // Show modal (handles both .active, .is-open, and inline display)
        modal.classList.add('active', 'is-open');
        modal.setAttribute('aria-hidden', 'false');
        modal.style.display = 'flex';
        modal.style.opacity = '1';
        modal.style.visibility = 'visible';
        document.body.style.overflow = 'hidden';
      }
    });

    function closeModal() {
      modal.classList.remove('active', 'is-open');
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
      modal.style.opacity = '';
      modal.style.visibility = '';
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (bottomCloseBtn) bottomCloseBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }


  /* ==========================================================================
     06. PREVIOUS WINNERS MODAL
     ========================================================================== */
  function initWinnerModal() {
    const modal = document.getElementById('winner-modal');
    const closeBtn = document.getElementById('winner-modal-close');
    const thumbBoxes = document.querySelectorAll('.winner-thumb-box');

    const imgEl = document.getElementById('winner-modal-img');
    const teamEl = document.getElementById('winner-modal-team');
    const collegeEl = document.getElementById('winner-modal-college');
    const trackEl = document.getElementById('winner-modal-track');

    if (!modal || !window.CODECRATZ_DATA) return;

    thumbBoxes.forEach((box) => {
      box.addEventListener('click', () => {
        const index = parseInt(box.getAttribute('data-winner-index'), 10) || 0;
        const winner = window.CODECRATZ_DATA.previousWinners[index];
        if (!winner) return;

        if (imgEl) {
          imgEl.src = winner.image;
          imgEl.alt = winner.teamName;
        }
        if (teamEl) teamEl.textContent = winner.teamName;
        if (collegeEl) collegeEl.textContent = winner.collegeName;
        if (trackEl) trackEl.textContent = winner.problemTrack;

        modal.classList.dd('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* ==========================================================================
     07. SPONSORS 3D FLIP CARDS (Hover PC, Click Mobile)
     ========================================================================== */
  function initSponsorsFlip() {
    const flipCards = document.querySelectorAll('.flip-card-wrapper');

    flipCards.forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('is-flipped');
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('is-flipped');
        }
      });
    });
  }

  /* ==========================================================================
     08. TRANSIT TABS (Train, Car, Bus - 3 Clean Points)
     ========================================================================== */
  function initTransitTabs() {
    const tabs = document.querySelectorAll('.transit-tab');
    const contentBox = document.getElementById('transit-content-box');
    if (!tabs.length || !contentBox || !window.CODECRATZ_DATA) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const mode = tab.getAttribute('data-transit');
        const points = window.CODECRATZ_DATA.transitGuides[mode] || [];

        contentBox.innerHTML = `
          <ul class="transit-bullet-list">
            ${points.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        `;
      });
    });
  }

  /* ==========================================================================
     09. GLIMPSE VIDEO AUTOPLAY, CONTROLS & IIT BOMBAY SCROLL ANIMATION
     Starts large, transitions to medium size as flanking images gracefully reveal!
     ========================================================================== */
  function initGlimpseVideo() {
    const stage = document.getElementById('glimpse-scroll-stage');
    const video = document.getElementById('glimpse-video');
    const playBtn = document.getElementById('v-play-btn');
    const seekTrack = document.getElementById('v-seek-track');
    const seekFill = document.getElementById('v-seek-fill');
    const timeDisplay = document.getElementById('v-time');
    const muteBtn = document.getElementById('v-mute-btn');
    const fsBtn = document.getElementById('v-fs-btn');
    const videoWrapper = document.getElementById('video-wrapper');

    if (!video) return;

    // Scroll-driven size transition (IIT Bombay Style)
    function onGlimpseScroll() {
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // When the video stage is well within view, trigger medium-scale reveal of side images
      if (rect.top <= windowHeight * 0.45 && rect.bottom >= windowHeight * 0.2) {
        stage.classList.add('revealed');
      } else {
        stage.classList.remove('revealed');
      }
    }

    window.addEventListener('scroll', onGlimpseScroll, { passive: true });
    onGlimpseScroll();

    // Autoplay observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              video.muted = true;
              video.play().catch(() => {});
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(video);

    function formatTime(seconds) {
      if (isNaN(seconds)) return '0:00';
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    // Play/Pause
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (video.paused) {
          video.play();
          playBtn.querySelector('.v-icon').textContent = '⏸';
        } else {
          video.pause();
          playBtn.querySelector('.v-icon').textContent = '▶';
        }
      });

      video.addEventListener('play', () => {
        playBtn.querySelector('.v-icon').textContent = '⏸';
      });

      video.addEventListener('pause', () => {
        playBtn.querySelector('.v-icon').textContent = '▶';
      });
    }

    // Progress updates
    video.addEventListener('timeupdate', () => {
      if (video.duration) {
        const percent = (video.currentTime / video.duration) * 100;
        if (seekFill) seekFill.style.width = `${percent}%`;
        if (timeDisplay) {
          timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
        }
      }
    });

    // Seek on Click
    if (seekTrack) {
      seekTrack.addEventListener('click', (e) => {
        const rect = seekTrack.getBoundingClientRect();
        const clickPos = (e.clientX - rect.left) / rect.width;
        video.currentTime = clickPos * video.duration;
      });
    }

    // Mute/Unmute
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        muteBtn.querySelector('.v-icon').textContent = video.muted ? '🔇' : '🔊';
      });
    }

    // Fullscreen
    if (fsBtn && videoWrapper) {
      fsBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          videoWrapper.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });
    }
  }

  /* ==========================================================================
     10. APV COUNCIL CONTACTS & COPY PHONE ACTION
     ========================================================================== */
  function initContactActions() {
    const copyBtns = document.querySelectorAll('.phone-copy-btn');
    const toast = document.getElementById('toast-notify');
    let toastTimeout;

    function showToast(msg) {
      if (!toast) return;
      const msgEl = toast.querySelector('.toast-msg');
      if (msgEl) msgEl.textContent = msg;

      toast.classList.add('show');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }

        copyBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const phone = btn.getAttribute('data-phone');
        if (!phone) return;

        navigator.clipboard.writeText(phone).then(
          () => {
            showToast(`Copied ${phone} to clipboard!`);
          },
          () => {
            const input = document.createElement('input');
            input.value = phone;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            showToast(`Copied ${phone} to clipboard!`);
          }
        );
      });
    });

    // Touch, Click & Keyboard Interaction for Council Cards
    const councilCards = document.querySelectorAll('.council-card');

    councilCards.forEach((card) => {
      // Ensure accessibility attributes
      if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '0');
      if (!card.hasAttribute('role')) card.setAttribute('role', 'region');
      const memberName = card.querySelector('.member-name')?.textContent?.trim() || 'Council Member';
      if (!card.hasAttribute('aria-label')) card.setAttribute('aria-label', `${memberName} contact card`);
      card.setAttribute('aria-expanded', 'false');

      // Tap / Click Interaction: toggle on touch/click without blocking button clicks
      card.addEventListener('click', (e) => {
        // If clicking an active contact action (phone, email, social), let it execute naturally
        if (e.target.closest('.contact-full-btn') || e.target.closest('.social-duo-btn')) {
          return;
        }

        const isCurrentlyActive = card.classList.contains('is-active');

        // Close all other open cards
        councilCards.forEach((otherCard) => {
          if (otherCard !== card) {
            otherCard.classList.remove('is-active');
            otherCard.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current card
        if (isCurrentlyActive) {
          card.classList.remove('is-active');
          card.setAttribute('aria-expanded', 'false');
        } else {
          card.classList.add('is-active');
          card.setAttribute('aria-expanded', 'true');
        }
      });

      // Keyboard support: Enter / Space toggles card
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target === card) {
            e.preventDefault();
            card.click();
          }
        }
      });
    });

    // Close cards when tapping/clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.council-card')) {
        councilCards.forEach((card) => {
          card.classList.remove('is-active');
          card.setAttribute('aria-expanded', 'false');
        });
      }
    });

    // FAQ Accordion

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
      const qBtn = item.querySelector('.faq-question-btn');
      if (qBtn) {
        qBtn.addEventListener('click', () => {
          const isOpen = item.classList.toggle('open');
          qBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }
    });
  }

})();









// Prize Pool Count-Up Animation — Once Only
document.addEventListener("DOMContentLoaded", () => {
    const prizeCounter = document.querySelector(
        ".pure-prize-card [data-count-up]"
    );

    if (!prizeCounter) return;

    const target = Number(prizeCounter.dataset.countUp);
    const duration = 2500;
    const formatter = new Intl.NumberFormat("en-IN");

    function animateCount() {
        const startTime = performance.now();

        function updateCount(currentTime) {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(easedProgress * target);

            prizeCounter.textContent = formatter.format(
                progress === 1 ? target : currentValue
            );

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            }
        }

        requestAnimationFrame(updateCount);
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        observer.observe(prizeCounter);
    } else {
        animateCount();
    }
});

/* ==========================================================================
   RIPPLE PORTAL WIPE — self-contained. No-ops if #contact is missing.
   Delegated Pointer Events on the Contact section. Does not edit initContactActions.
   ========================================================================== */
(function () {
  'use strict';

  var ICONS = {
    phone: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.46 8.76c.94 0 1.7-.76 1.7-1.7s-.76-1.7-1.7-1.7-1.7.76-1.7 1.7.76 1.7 1.7 1.7m1.4 9.74v-8.37H5.06v8.37h2.8z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5M12 7a5 5 0 110 10 5 5 0 010-10z"/></svg>'
  };

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  onReady(function initRipplePortal() {
    var root = document.getElementById('contact');
    if (!root) return;

    var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    var fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    var OPEN_MS = 650;
    var CLOSE_MS = 450;
    var FADE_MS = 150;
    var timers = new WeakMap();
    var press = null;
    var skipClick = false;
    var lastScrollY = window.scrollY || 0;

    function reduced() {
      return reduceMq.matches;
    }

    function isFine(e) {
      if (e && e.pointerType === 'touch') return false;
      if (e && (e.pointerType === 'mouse' || e.pointerType === 'pen')) return true;
      return fineMq.matches;
    }

    function cards() {
      return root.querySelectorAll('.council-card.rp-ready');
    }

    function farthestRadius(x, y, w, h) {
      return Math.ceil(Math.max(
        Math.hypot(x, y),
        Math.hypot(w - x, y),
        Math.hypot(x, h - y),
        Math.hypot(w - x, h - y)
      ));
    }

    function setOrigin(card, clientX, clientY) {
      var rect = card.getBoundingClientRect();
      var x = rect.width / 2;
      var y = rect.height / 2;
      if (typeof clientX === 'number' && typeof clientY === 'number') {
        x = clientX - rect.left;
        y = clientY - rect.top;
      }
      x = Math.max(0, Math.min(rect.width, x));
      y = Math.max(0, Math.min(rect.height, y));
      card.style.setProperty('--rp-x', x + 'px');
      card.style.setProperty('--rp-y', y + 'px');
      card.style.setProperty('--rp-r', farthestRadius(x, y, rect.width, rect.height) + 'px');
    }

    function clearTimers(card) {
      var t = timers.get(card);
      if (!t) return;
      if (t.closeWait) clearTimeout(t.closeWait);
      if (t.anim) clearTimeout(t.anim);
      if (t.pulse) clearTimeout(t.pulse);
      timers.set(card, {});
    }

    function markAnimating(card, ms) {
      var wipes = card.querySelectorAll('.rp-wipe');
      card.classList.add('rp-animating');
      for (var i = 0; i < wipes.length; i++) wipes[i].style.willChange = 'clip-path';
      var rec = timers.get(card) || {};
      if (rec.anim) clearTimeout(rec.anim);
      rec.anim = setTimeout(function () {
        card.classList.remove('rp-animating');
        for (var j = 0; j < wipes.length; j++) wipes[j].style.willChange = '';
      }, ms + 90);
      timers.set(card, rec);

      function onEnd(ev) {
        if (ev.propertyName !== 'clip-path' && ev.propertyName !== '-webkit-clip-path' && ev.propertyName !== 'opacity') return;
        card.classList.remove('rp-animating');
        for (var k = 0; k < wipes.length; k++) wipes[k].style.willChange = '';
      }
      if (wipes[1]) {
        wipes[1].addEventListener('transitionend', onEnd, { once: true });
      }
    }

    function closeCard(card, clientX, clientY, instant) {
      if (!card || (!card.classList.contains('rp-open') && !card.classList.contains('rp-closing'))) {
        if (card) {
          card.classList.remove('rp-pinned', 'rp-content-in');
          card.setAttribute('aria-expanded', 'false');
        }
        return;
      }
      clearTimers(card);
      if (typeof clientX === 'number') setOrigin(card, clientX, clientY);

      if (instant || reduced()) {
        card.style.setProperty('--rp-duration', reduced() ? '200ms' : '0ms');
        card.classList.remove('rp-open', 'rp-pinned', 'rp-content-in', 'rp-closing', 'rp-animating');
        card.setAttribute('aria-expanded', 'false');
        var snapLayers = card.querySelector('.rp-layers');
        if (snapLayers) snapLayers.setAttribute('aria-hidden', 'true');
        requestAnimationFrame(function () {
          card.style.removeProperty('--rp-duration');
        });
        return;
      }

      card.classList.add('rp-closing');
      card.classList.remove('rp-content-in', 'rp-pinned');
      card.setAttribute('aria-expanded', 'false');
      var closingLayers = card.querySelector('.rp-layers');
      if (closingLayers) closingLayers.setAttribute('aria-hidden', 'true');
      card.style.setProperty('--rp-duration', CLOSE_MS + 'ms');

      var rec = timers.get(card) || {};
      rec.closeWait = setTimeout(function () {
        card.classList.remove('rp-open');
        markAnimating(card, CLOSE_MS);
        rec.closeWait = setTimeout(function () {
          card.classList.remove('rp-closing');
          card.style.removeProperty('--rp-duration');
        }, CLOSE_MS);
        timers.set(card, rec);
      }, FADE_MS);
      timers.set(card, rec);
    }

    function closeOthers(except, instant) {
      cards().forEach(function (card) {
        if (card !== except) closeCard(card, undefined, undefined, instant);
      });
    }

    function openCard(card, clientX, clientY) {
      if (!card) return;
      closeOthers(card, false);
      clearTimers(card);
      setOrigin(card, clientX, clientY);
      card.style.setProperty('--rp-duration', (reduced() ? 200 : OPEN_MS) + 'ms');
      card.classList.remove('rp-closing');
      card.classList.add('rp-open', 'rp-content-in');
      card.setAttribute('aria-expanded', 'true');
      var openLayers = card.querySelector('.rp-layers');
      if (openLayers) openLayers.setAttribute('aria-hidden', 'false');
      markAnimating(card, reduced() ? 200 : OPEN_MS);
    }

    function pulseAt(card, clientX, clientY) {
      if (reduced()) return;
      setOrigin(card, clientX, clientY);
      card.classList.remove('rp-pulse');
      void card.offsetWidth;
      card.classList.add('rp-pulse');
      var rec = timers.get(card) || {};
      if (rec.pulse) clearTimeout(rec.pulse);
      rec.pulse = setTimeout(function () {
        card.classList.remove('rp-pulse');
      }, 420);
      timers.set(card, rec);
    }

    function onControl(target) {
      return !!(target && target.closest && target.closest('.rp-line, .rp-icon-btn, a, button'));
    }

    function buildCard(card) {
      if (card.querySelector('.rp-layers')) return;

      var name = (card.querySelector('.member-name') && card.querySelector('.member-name').textContent || '').trim();
      var role = (card.querySelector('.member-role') && card.querySelector('.member-role').textContent || '').trim();
      var phoneBtn = card.querySelector('.member-contacts-stack .phone-copy-btn');
      var emailLink = card.querySelector('.member-contacts-stack .email-link-btn');
      var liLink = card.querySelector('.member-contacts-stack .social-duo-btn.linkedin');
      var igLink = card.querySelector('.member-contacts-stack .social-duo-btn.instagram');
      var phone = phoneBtn ? phoneBtn.getAttribute('data-phone') || '' : '';
      var phoneLabel = phoneBtn && phoneBtn.querySelector('.c-val') ? phoneBtn.querySelector('.c-val').textContent.trim() : phone;
      var email = emailLink ? (emailLink.getAttribute('href') || '').replace(/^mailto:/i, '') : '';
      var emailHref = emailLink ? emailLink.getAttribute('href') : ('mailto:' + email);
      var liHref = liLink ? liLink.getAttribute('href') : '#';
      var igHref = igLink ? igLink.getAttribute('href') : '#';

      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-expanded', 'false');
      card.setAttribute('aria-label', 'Contact ' + name + ', ' + role);

      var layers = document.createElement('div');
      layers.className = 'rp-layers';
      layers.setAttribute('aria-hidden', 'true');
      layers.innerHTML =
        '<span class="rp-hint" aria-hidden="true">+</span>' +
        '<span class="rp-tap-pulse" aria-hidden="true"></span>' +
        '<div class="rp-wipe rp-wipe-a" aria-hidden="true"></div>' +
        '<div class="rp-wipe rp-panel">' +
          '<div class="rp-panel-scroll">' +
            '<div class="rp-identity rp-stagger">' +
              '<div class="rp-name"></div>' +
              '<div class="rp-role"></div>' +
            '</div>' +
            '<button type="button" class="rp-line rp-stagger rp-phone"></button>' +
            '<a class="rp-line rp-stagger rp-email"></a>' +
            '<div class="rp-actions rp-stagger">' +
              '<a class="rp-icon-btn rp-call" aria-label="Call"></a>' +
              '<a class="rp-icon-btn rp-mail" aria-label="Email"></a>' +
              '<a class="rp-icon-btn rp-li" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"></a>' +
              '<a class="rp-icon-btn rp-ig" target="_blank" rel="noopener noreferrer" aria-label="Instagram"></a>' +
            '</div>' +
          '</div>' +
        '</div>';

      layers.querySelector('.rp-name').textContent = name;
      layers.querySelector('.rp-role').textContent = role;

      var copyEl = layers.querySelector('.rp-phone');
      copyEl.setAttribute('aria-label', 'Copy phone number ' + phoneLabel);
      copyEl.innerHTML = ICONS.phone + '<span>' + phoneLabel + '</span>';
      copyEl.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        if (phoneBtn) phoneBtn.click();
      });

      var mailRow = layers.querySelector('.rp-email');
      mailRow.setAttribute('href', emailHref);
      mailRow.setAttribute('aria-label', 'Email ' + email);
      mailRow.innerHTML = ICONS.mail + '<span>' + email + '</span>';

      var callBtn = layers.querySelector('.rp-call');
      callBtn.setAttribute('href', 'tel:' + phone);
      callBtn.innerHTML = ICONS.phone;

      var mailBtn = layers.querySelector('.rp-mail');
      mailBtn.setAttribute('href', emailHref);
      mailBtn.innerHTML = ICONS.mail;

      var liBtn = layers.querySelector('.rp-li');
      liBtn.setAttribute('href', liHref);
      liBtn.innerHTML = ICONS.linkedin;

      var igBtn = layers.querySelector('.rp-ig');
      igBtn.setAttribute('href', igHref);
      igBtn.innerHTML = ICONS.instagram;

      layers.addEventListener('click', function (ev) {
        if (onControl(ev.target)) ev.stopPropagation();
      });
      layers.addEventListener('pointerdown', function (ev) {
        if (onControl(ev.target)) ev.stopPropagation();
      });

      var iconBtns = layers.querySelectorAll('.rp-icon-btn');
      for (var i = 0; i < iconBtns.length; i++) {
        iconBtns[i].addEventListener('pointerdown', function (ev) {
          var btn = ev.currentTarget;
          var r = btn.getBoundingClientRect();
          btn.style.setProperty('--rp-ix', (ev.clientX - r.left) + 'px');
          btn.style.setProperty('--rp-iy', (ev.clientY - r.top) + 'px');
          btn.classList.remove('rp-pressed');
          void btn.offsetWidth;
          btn.classList.add('rp-pressed');
          setTimeout(function () { btn.classList.remove('rp-pressed'); }, 420);
        });
      }

      card.appendChild(layers);
      card.classList.add('rp-ready');
    }

    root.querySelectorAll('.council-card').forEach(buildCard);

    root.addEventListener('pointerover', function (e) {
      if (!isFine(e)) return;
      var card = e.target.closest('.council-card');
      if (!card || !root.contains(card)) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      openCard(card, e.clientX, e.clientY);
    });

    root.addEventListener('pointerout', function (e) {
      if (!isFine(e)) return;
      var card = e.target.closest('.council-card');
      if (!card || !root.contains(card)) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      if (card.classList.contains('rp-pinned')) return;
      closeCard(card, e.clientX, e.clientY);
    });

    root.addEventListener('pointerdown', function (e) {
      var card = e.target.closest('.council-card');
      if (!card || !root.contains(card)) return;
      press = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        t: Date.now(),
        card: card,
        touch: !isFine(e),
        control: onControl(e.target)
      };
      if (press.touch) pulseAt(card, e.clientX, e.clientY);
    }, { passive: true });

    root.addEventListener('pointerup', function (e) {
      if (!press || press.id !== e.pointerId) return;
      var data = press;
      press = null;
      if (!data.touch) return;
      var dist = Math.hypot(e.clientX - data.x, e.clientY - data.y);
      var dt = Date.now() - data.t;
      if (dist >= 10 || dt >= 300) return;
      if (data.control) return;
      skipClick = true;
      if (data.card.classList.contains('rp-open')) {
        closeCard(data.card, e.clientX, e.clientY);
      } else {
        openCard(data.card, e.clientX, e.clientY);
      }
    }, { passive: true });

    root.addEventListener('pointercancel', function () {
      press = null;
    }, { passive: true });

    root.addEventListener('click', function (e) {
      var card = e.target.closest('.council-card');
      if (!card || !root.contains(card)) return;
      if (onControl(e.target)) return;
      e.stopPropagation();
      if (skipClick) {
        skipClick = false;
        return;
      }
      if (!isFine(e) && !fineMq.matches) {
        return;
      }
      if (card.classList.contains('rp-pinned')) {
        card.classList.remove('rp-pinned');
      } else {
        if (!card.classList.contains('rp-open')) openCard(card, e.clientX, e.clientY);
        card.classList.add('rp-pinned');
        card.setAttribute('aria-expanded', 'true');
      }
    }, true);

    root.addEventListener('keydown', function (e) {
      var card = e.target.closest('.council-card');
      if (!card || e.target !== card) return;
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      e.stopPropagation();
      if (card.classList.contains('rp-open')) {
        closeCard(card);
      } else {
        openCard(card);
        card.classList.add('rp-pinned');
      }
    }, true);

    root.addEventListener('focusin', function (e) {
      var card = e.target.closest('.council-card');
      if (!card || !root.contains(card)) return;
      if (press && press.touch) return;
      if (!fineMq.matches) return;
      if (!card.classList.contains('rp-open')) openCard(card);
    });

    root.addEventListener('focusout', function (e) {
      var card = e.target.closest('.council-card');
      if (!card) return;
      var next = e.relatedTarget;
      if (next && card.contains(next)) return;
      if (card.classList.contains('rp-pinned') && isFine()) return;
      closeCard(card);
    });

    document.addEventListener('pointerdown', function (e) {
      if (e.target.closest('#contact .council-card')) return;
      cards().forEach(function (card) {
        closeCard(card, e.clientX, e.clientY);
      });
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        cards().forEach(function (card) { closeCard(card); });
      }
    });

    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (Math.abs(y - lastScrollY) > 28) {
        cards().forEach(function (card) {
          if (card.classList.contains('rp-open')) closeCard(card);
        });
      }
      lastScrollY = y;
    }, { passive: true });

    window.addEventListener('resize', function () {
      cards().forEach(function (card) { closeCard(card, undefined, undefined, true); });
    }, { passive: true });

    window.addEventListener('orientationchange', function () {
      cards().forEach(function (card) { closeCard(card, undefined, undefined, true); });
    });
  });
})();

















/* ===== Contact — Ripple Portal Wipe ===== */
(function () {
  'use strict';

  var PHOTO_RATIO = 0;                                  // 0 = auto (keeps your current photo proportions). Or e.g. 6 / 7
  var HUES = [188, 265, 320, 160, 205, 285, 340, 172];  // neon accent per card

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function clean(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  ready(function () {
    var root = document.getElementById('contact');
    if (!root || root.getAttribute('data-rp-ready')) return;
    var list = root.querySelectorAll('.council-card');
    if (!list.length) { console.warn('[contact] .council-card not found'); return; }

    var cards = [];
    var openCard = null;
    var lastType = 'mouse';

    /* ---------- toast + copy ---------- */
    var toast = make('div', 'rp-toast');
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    var toastTimer;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
    }
    function copyText(t) {
      function done() { showToast('📋 Number copied: ' + t); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = t; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { showToast('Could not copy, please copy manually'); }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, fallback);
      else fallback();
    }

    /* ---------- portal geometry + open / close ---------- */
    function pointFrom(card, e) {
      var b = card.getBoundingClientRect();
      if (e && (e.clientX || e.clientY)) return { x: e.clientX - b.left, y: e.clientY - b.top };
      return { x: b.width / 2, y: b.height / 2 };
    }
    function setPoint(card, x, y) {
      var w = card.offsetWidth, h = card.offsetHeight;
      x = Math.max(0, Math.min(w, x)); y = Math.max(0, Math.min(h, y));
      var r = Math.ceil(Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y))) + 2;
      card.style.setProperty('--rp-x', x + 'px');
      card.style.setProperty('--rp-y', y + 'px');
      card.style.setProperty('--rp-r', r + 'px');
    }
    function open(card, pt) {
      if (card.classList.contains('is-open')) return;
      if (openCard && openCard !== card) close(openCard);
      card.classList.add('rp-noanim');           // start the circle exactly at the pointer (no drifting)
      setPoint(card, pt.x, pt.y);
      void card.offsetWidth;
      card.classList.remove('rp-noanim');
      card.classList.add('is-open');
      card.querySelector('.rp-toggle').setAttribute('aria-expanded', 'true');
      openCard = card;
    }
    function close(card, pt) {
      if (!card.classList.contains('is-open')) return;
      if (pt) setPoint(card, pt.x, pt.y);        // collapse toward where the pointer left
      card.classList.remove('is-open', 'is-pinned');
      card.querySelector('.rp-toggle').setAttribute('aria-expanded', 'false');
      if (openCard === card) openCard = null;
    }

    /* ---------- build the layers inside each existing card ---------- */
    Array.prototype.forEach.call(list, function (card) {
      var photo = card.querySelector('.council-photo-wrap');
      var img = card.querySelector('.council-rect-img') || card.querySelector('img');
      var info = card.querySelector('.council-info-body');
      var nameEl = card.querySelector('.member-name');
      var roleEl = card.querySelector('.member-role');
      var stack = card.querySelector('.member-contacts-stack');
      if (!photo || !info || !nameEl) return;

      var name = clean(nameEl), role = clean(roleEl);

      // measure the current photo BEFORE any style change so its size stays the same
      var ratio = PHOTO_RATIO;
      if (!ratio) {
        var pr = photo.getBoundingClientRect();
        ratio = (pr.width > 40 && pr.height > 40) ? pr.width / pr.height : 6 / 7;
      }
      ratio = Math.min(1.6, Math.max(0.5, ratio));

      var toggle = make('button', 'rp-toggle');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Show contact details for ' + name + (role ? ', ' + role : ''));

      var hint = make('span', 'rp-hint', '+');
      hint.setAttribute('aria-hidden', 'true');

      var wa = make('div', 'rp-wipe rp-wipe-a'); wa.setAttribute('aria-hidden', 'true');
      var wb = make('div', 'rp-wipe rp-wipe-b'); wb.setAttribute('aria-hidden', 'true');

      var panel = make('div', 'rp-panel');
      panel.setAttribute('role', 'group');
      panel.setAttribute('aria-label', 'Contact details for ' + name);

      var n = 0;
      var head = make('div', 'rp-item');
      head.style.setProperty('--i', n++);
      head.appendChild(make('div', 'rp-p-name', name));
      if (role) head.appendChild(make('div', 'rp-p-role', role));
      panel.appendChild(head);

      // move your ORIGINAL phone button, email link and social buttons into the panel
      if (stack) {
        Array.prototype.slice.call(stack.children).forEach(function (kid) {
          var w = make('div', 'rp-item');
          w.style.setProperty('--i', n++);
          w.appendChild(kid);
          panel.appendChild(w);
        });
        if (stack.parentNode) stack.parentNode.removeChild(stack);
      }

      card.appendChild(toggle);
      card.appendChild(hint);
      card.appendChild(wa);
      card.appendChild(wb);
      card.appendChild(panel);

      card.removeAttribute('tabindex');      // the new toggle button is the keyboard target now
      card.removeAttribute('aria-expanded');
      if (img) img.alt = name;

      card.style.setProperty('--rp-hue', HUES[cards.length % HUES.length]);
      card.style.setProperty('--rp-ratio', ratio.toFixed(4));
      card.classList.add('rp-card');
      cards.push(card);

      /* hover (mouse / pen only) */
      card.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        open(card, pointFrom(card, e));
      });
      card.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'touch') return;
        if (!card.classList.contains('is-pinned')) close(card, pointFrom(card, e));
      });
    });

    if (!cards.length) { console.warn('[contact] nothing was upgraded'); return; }
    root.setAttribute('data-rp-ready', '1');

    /* ---------- clicks / taps (capture phase so old handlers never interfere) ---------- */
    root.addEventListener('pointerdown', function (e) {
      lastType = e.pointerType || 'mouse';
      var b = e.target.closest && e.target.closest('.rp-card .contact-full-btn, .rp-card .social-duo-btn');
      if (!b) return;
      var rect = b.getBoundingClientRect();
      var s = make('span', 'rp-ripple');
      s.style.left = (e.clientX - rect.left) + 'px';
      s.style.top = (e.clientY - rect.top) + 'px';
      b.appendChild(s);
      s.addEventListener('animationend', function () { s.remove(); });
    }, true);

    root.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.council-card.rp-card');
      if (!card) return;

      var phone = e.target.closest('.phone-copy-btn');
      if (phone) {                                     // copy number, keep the card open
        e.stopPropagation(); e.preventDefault();
        copyText(phone.getAttribute('data-phone') || clean(phone));
        return;
      }
      if (e.target.closest('a')) return;               // email / LinkedIn / Instagram work normally

      e.stopPropagation();
      var isOpen = card.classList.contains('is-open');
      var pinned = card.classList.contains('is-pinned');
      var mouse = (lastType === 'mouse' || lastType === 'pen') && e.detail > 0;
      var pt = pointFrom(card, e);

      if (mouse) {                                     // desktop: hover opens, click pins, click again closes
        if (isOpen && !pinned) card.classList.add('is-pinned');
        else if (isOpen && pinned) close(card, pt);
        else { open(card, pt); card.classList.add('is-pinned'); }
      } else {                                         // touch / keyboard: simple toggle
        if (isOpen) close(card, pt);
        else { open(card, pt); card.classList.add('is-pinned'); }
      }
    }, true);

    /* ---------- global behaviour ---------- */
    document.addEventListener('click', function (e) {
      if (openCard && !openCard.contains(e.target)) close(openCard);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openCard) {
        var c = openCard, t = c.querySelector('.rp-toggle');
        close(c);
        if (c.contains(document.activeElement)) t.focus();
      }
    });
    if ('IntersectionObserver' in window) {            // scrolled out of view -> close (helps on phones)
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting && en.target.classList.contains('is-open')) close(en.target);
        });
      });
      cards.forEach(function (c) { io.observe(c); });
    }
    var lastW = window.innerWidth;                     // rotate / resize closes it (ignores mobile address-bar scroll)
    window.addEventListener('resize', function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; if (openCard) close(openCard); }
    });
  });
})();











// Claude change2



/* ===== Contact — Ripple Portal Wipe (v2) ===== */
(function () {
  'use strict';

  var HUES = [188, 196, 204, 182, 200, 192, 208, 186];  // cool cyan-to-blue accents (change to match your brand)

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function clean(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  ready(function () {
    var root = document.getElementById('contact');
    if (!root || root.getAttribute('data-rp-ready')) return;
    var list = root.querySelectorAll('.council-card');
    if (!list.length) { console.warn('[contact] .council-card not found'); return; }

    var cards = [];
    var openCard = null;
    var lastType = 'mouse';

    /* ---------- toast + copy ---------- */
    var toast = make('div', 'rp-toast');
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    var toastTimer;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
    }
    function copyText(t) {
      function done() { showToast('📋 Number copied: ' + t); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = t; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { showToast('Could not copy, please copy manually'); }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, fallback);
      else fallback();
    }

    /* ---------- portal geometry + open / close ---------- */
    function pointFrom(card, e) {
      var b = card.getBoundingClientRect();
      if (e && (e.clientX || e.clientY)) return { x: e.clientX - b.left, y: e.clientY - b.top };
      return { x: b.width / 2, y: b.height / 2 };
    }
    function setPoint(card, x, y) {
      var w = card.offsetWidth, h = card.offsetHeight;
      x = Math.max(0, Math.min(w, x)); y = Math.max(0, Math.min(h, y));
      var r = Math.ceil(Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y))) + 2;
      card.style.setProperty('--rp-x', x + 'px');
      card.style.setProperty('--rp-y', y + 'px');
      card.style.setProperty('--rp-r', r + 'px');
    }
    function open(card, pt) {
      if (card.classList.contains('is-open')) return;
      if (openCard && openCard !== card) close(openCard);
      card.classList.add('rp-noanim');           // start the circle exactly at the pointer (no drifting)
      setPoint(card, pt.x, pt.y);
      void card.offsetWidth;
      card.classList.remove('rp-noanim');
      card.classList.add('is-open');
      card.querySelector('.rp-toggle').setAttribute('aria-expanded', 'true');
      openCard = card;
    }
    function close(card, pt) {
      if (!card.classList.contains('is-open')) return;
      if (pt) setPoint(card, pt.x, pt.y);        // collapse toward where the pointer left
      card.classList.remove('is-open', 'is-pinned');
      card.querySelector('.rp-toggle').setAttribute('aria-expanded', 'false');
      if (openCard === card) openCard = null;
    }

    /* ---------- build the layers inside each existing card ---------- */
    Array.prototype.forEach.call(list, function (card) {
      var photo = card.querySelector('.council-photo-wrap');
      var img = card.querySelector('.council-rect-img') || card.querySelector('img');
      var info = card.querySelector('.council-info-body');
      var nameEl = card.querySelector('.member-name');
      var roleEl = card.querySelector('.member-role');
      var stack = card.querySelector('.member-contacts-stack');
      if (!photo || !info || !nameEl) return;

      var name = clean(nameEl), role = clean(roleEl);

      var toggle = make('button', 'rp-toggle');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Show contact details for ' + name + (role ? ', ' + role : ''));

      var wa = make('div', 'rp-wipe rp-wipe-a'); wa.setAttribute('aria-hidden', 'true');
      var wb = make('div', 'rp-wipe rp-wipe-b'); wb.setAttribute('aria-hidden', 'true');

      var panel = make('div', 'rp-panel');
      panel.setAttribute('role', 'group');
      panel.setAttribute('aria-label', 'Contact details for ' + name);

      var n = 0;
      var head = make('div', 'rp-item');
      head.style.setProperty('--i', n++);
      head.appendChild(make('div', 'rp-p-name', name));
      if (role) head.appendChild(make('div', 'rp-p-role', role));
      panel.appendChild(head);

      // move your ORIGINAL phone button, email link and social buttons into the panel
      if (stack) {
        Array.prototype.slice.call(stack.children).forEach(function (kid) {
          var w = make('div', 'rp-item');
          w.style.setProperty('--i', n++);
          w.appendChild(kid);
          panel.appendChild(w);
        });
        if (stack.parentNode) stack.parentNode.removeChild(stack);
      }

      card.appendChild(toggle);
      card.appendChild(wa);
      card.appendChild(wb);
      card.appendChild(panel);

      card.removeAttribute('tabindex');      // the new toggle button is the keyboard target now
      card.removeAttribute('aria-expanded');
      if (img) img.alt = name;

      card.style.setProperty('--rp-hue', HUES[cards.length % HUES.length]);
      card.classList.add('rp-card');
      cards.push(card);

      /* hover (mouse / pen only) */
      card.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        open(card, pointFrom(card, e));
      });
      card.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'touch') return;
        if (!card.classList.contains('is-pinned')) close(card, pointFrom(card, e));
      });
    });

    if (!cards.length) { console.warn('[contact] nothing was upgraded'); return; }
    root.setAttribute('data-rp-ready', '1');

    /* ---------- clicks / taps (capture phase so old handlers never interfere) ---------- */
    root.addEventListener('pointerdown', function (e) {
      lastType = e.pointerType || 'mouse';
      var b = e.target.closest && e.target.closest('.rp-card .contact-full-btn, .rp-card .social-duo-btn');
      if (!b) return;
      var rect = b.getBoundingClientRect();
      var s = make('span', 'rp-ripple');
      s.style.left = (e.clientX - rect.left) + 'px';
      s.style.top = (e.clientY - rect.top) + 'px';
      b.appendChild(s);
      s.addEventListener('animationend', function () { s.remove(); });
    }, true);

    root.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.council-card.rp-card');
      if (!card) return;

      var phone = e.target.closest('.phone-copy-btn');
      if (phone) {                                     // copy number, keep the card open
        e.stopPropagation(); e.preventDefault();
        copyText(phone.getAttribute('data-phone') || clean(phone));
        return;
      }
      if (e.target.closest('a')) return;               // email / LinkedIn / Instagram work normally

      e.stopPropagation();
      var isOpen = card.classList.contains('is-open');
      var pinned = card.classList.contains('is-pinned');
      var mouse = (lastType === 'mouse' || lastType === 'pen') && e.detail > 0;
      var pt = pointFrom(card, e);

      if (mouse) {                                     // desktop: hover opens, click pins, click again closes
        if (isOpen && !pinned) card.classList.add('is-pinned');
        else if (isOpen && pinned) close(card, pt);
        else { open(card, pt); card.classList.add('is-pinned'); }
      } else {                                         // touch / keyboard: simple toggle
        if (isOpen) close(card, pt);
        else { open(card, pt); card.classList.add('is-pinned'); }
      }
    }, true);

    /* ---------- global behaviour ---------- */
    document.addEventListener('click', function (e) {
      if (openCard && !openCard.contains(e.target)) close(openCard);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openCard) {
        var c = openCard, t = c.querySelector('.rp-toggle');
        close(c);
        if (c.contains(document.activeElement)) t.focus();
      }
    });
    if ('IntersectionObserver' in window) {            // scrolled out of view -> close (helps on phones)
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting && en.target.classList.contains('is-open')) close(en.target);
        });
      });
      cards.forEach(function (c) { io.observe(c); });
    }
    var lastW = window.innerWidth;                     // rotate / resize closes it (ignores mobile address-bar scroll)
    window.addEventListener('resize', function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; if (openCard) close(openCard); }
    });
  });
})();

















/* ===== Contact — Ripple Portal Wipe (v4) ===== */
(function () {
  'use strict';

  var HUES = [188, 196, 204, 182, 200, 192, 208, 186];   // cool cyan-to-blue accents

  var ICON_PHONE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_MAIL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function clean(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function iconSpan(html) { var s = make('span', 'cpw4-ico'); s.innerHTML = html; return s; }

  ready(function () {
    var root = document.getElementById('contact');
    if (!root || root.getAttribute('data-cpw4')) return;
    var oldGrids = Array.prototype.slice.call(root.querySelectorAll('.council-cards-grid'));
    if (!oldGrids.length) { console.warn('[contact v4] .council-cards-grid not found'); return; }

    var cards = [];
    var openCard = null;
    var lastType = 'mouse';

    /* ---------- toast + copy ---------- */
    var toast = make('div', 'cpw4-toast');
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    var toastTimer;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
    }
    function copyText(t) {
      function done() { showToast('📋 Number copied: ' + t); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = t; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { showToast('Could not copy, please copy manually'); }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, fallback);
      else fallback();
    }

    /* ---------- portal geometry + open / close ---------- */
    function pointFrom(card, e) {
      var b = card.getBoundingClientRect();
      if (e && (e.clientX || e.clientY)) return { x: e.clientX - b.left, y: e.clientY - b.top };
      return { x: b.width / 2, y: b.height / 2 };
    }
    function setPoint(card, x, y) {
      var w = card.offsetWidth, h = card.offsetHeight;
      x = Math.max(0, Math.min(w, x)); y = Math.max(0, Math.min(h, y));
      var r = Math.ceil(Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y))) + 2;
      card.style.setProperty('--x', x + 'px');
      card.style.setProperty('--y', y + 'px');
      card.style.setProperty('--r', r + 'px');
    }
    function open(card, pt) {
      if (card.classList.contains('cpw4-open')) return;
      if (openCard && openCard !== card) close(openCard);
      card.classList.add('cpw4-noanim');          // start the circle exactly at the pointer (no drifting)
      setPoint(card, pt.x, pt.y);
      void card.offsetWidth;
      card.classList.remove('cpw4-noanim');
      card.classList.add('cpw4-open');
      card.querySelector('.cpw4-toggle').setAttribute('aria-expanded', 'true');
      openCard = card;
    }
    function close(card, pt) {
      if (!card.classList.contains('cpw4-open')) return;
      if (pt) setPoint(card, pt.x, pt.y);         // collapse toward where the pointer left
      card.classList.remove('cpw4-open', 'cpw4-pinned');
      card.querySelector('.cpw4-toggle').setAttribute('aria-expanded', 'false');
      if (openCard === card) openCard = null;
    }

    /* ---------- read the data from one of your existing cards ---------- */
    function read(old) {
      var ph = old.querySelector('.phone-copy-btn');
      var em = old.querySelector('.email-link-btn');
      var li = old.querySelector('.social-duo-btn.linkedin');
      var ig = old.querySelector('.social-duo-btn.instagram');
      var phoneText = ph ? clean(ph.querySelector('.c-val') || ph) : '';
      var emailHref = em ? (em.getAttribute('href') || '').replace(/^mailto:/i, '') : '';
      return {
        img: old.querySelector('.council-rect-img') || old.querySelector('img'),
        name: clean(old.querySelector('.member-name')) || 'Council member',
        role: clean(old.querySelector('.member-role')),
        phone: ph ? (ph.getAttribute('data-phone') || phoneText) : '',
        phoneText: phoneText,
        email: emailHref,
        emailText: em ? clean(em.querySelector('.c-val') || em) : emailHref,
        li: li ? li.getAttribute('href') : '', liSvg: li ? li.querySelector('svg') : null,
        ig: ig ? ig.getAttribute('href') : '', igSvg: ig ? ig.querySelector('svg') : null
      };
    }

    function socialBtn(href, svg, label, who) {
      var a = make('a', 'cpw4-btn');
      a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', who + ' on ' + label);
      if (svg) { var c = svg.cloneNode(true); c.setAttribute('aria-hidden', 'true'); a.appendChild(c); }
      a.appendChild(make('span', null, label));
      return a;
    }

    /* ---------- build a brand-new card ---------- */
    function build(d, idx) {
      var card = make('div', 'cpw4-card');
      card.style.setProperty('--h', HUES[idx % HUES.length]);

      // photo (the same <img> element is moved over, so it does not reload)
      var photo = make('div', 'cpw4-photo');
      if (d.img) {
        var img = d.img;
        img.className = 'cpw4-img';
        img.removeAttribute('style'); img.removeAttribute('width'); img.removeAttribute('height');
        img.alt = d.name; img.draggable = false;
        photo.appendChild(img);
      }
      card.appendChild(photo);

      // name + post, always visible below the photo
      var cap = make('div', 'cpw4-cap');
      cap.appendChild(make('div', 'cpw4-name', d.name));
      if (d.role) cap.appendChild(make('div', 'cpw4-role', d.role));
      card.appendChild(cap);

      var toggle = make('button', 'cpw4-toggle');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Show contact details for ' + d.name + (d.role ? ', ' + d.role : ''));
      card.appendChild(toggle);

      var wa = make('div', 'cpw4-wipe cpw4-wipe-a'); wa.setAttribute('aria-hidden', 'true');
      var wb = make('div', 'cpw4-wipe cpw4-wipe-b'); wb.setAttribute('aria-hidden', 'true');
      card.appendChild(wa); card.appendChild(wb);

      // contact panel
      var panel = make('div', 'cpw4-panel');
      panel.setAttribute('role', 'group');
      panel.setAttribute('aria-label', 'Contact details for ' + d.name);
      var n = 0;
      function item(node) {
        var w = make('div', 'cpw4-item');
        w.style.setProperty('--i', n++);
        w.appendChild(node);
        panel.appendChild(w);
      }

      var head = make('div');
      head.appendChild(make('div', 'cpw4-pname', d.name));
      if (d.role) head.appendChild(make('div', 'cpw4-prole', d.role));
      item(head);

      if (d.phone) {
        var wrap = make('div', 'cpw4-phone');
        var copy = make('button', 'cpw4-row cpw4-copy');
        copy.type = 'button';
        copy.setAttribute('data-copy', d.phone);
        copy.setAttribute('aria-label', 'Copy phone number ' + (d.phoneText || d.phone));
        copy.appendChild(iconSpan(ICON_PHONE));
        copy.appendChild(make('span', 'cpw4-txt', d.phoneText || d.phone));
        var call = make('a', 'cpw4-call');
        call.href = 'tel:' + d.phone.replace(/[^\d+]/g, '');
        call.setAttribute('aria-label', 'Call ' + d.name);
        call.innerHTML = ICON_PHONE;
        wrap.appendChild(copy); wrap.appendChild(call);
        item(wrap);
      }
      if (d.email) {
        var mail = make('a', 'cpw4-row');
        mail.href = 'mailto:' + d.email;
        mail.appendChild(iconSpan(ICON_MAIL));
        mail.appendChild(make('span', 'cpw4-txt', d.emailText || d.email));
        item(mail);
      }
      if (d.li || d.ig) {
        var soc = make('div', 'cpw4-socials');
        if (d.li) soc.appendChild(socialBtn(d.li, d.liSvg, 'LinkedIn', d.name));
        if (d.ig) soc.appendChild(socialBtn(d.ig, d.igSvg, 'Instagram', d.name));
        item(soc);
      }
      card.appendChild(panel);

      /* hover (mouse / pen only) */
      card.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        open(card, pointFrom(card, e));
      });
      card.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'touch') return;
        if (!card.classList.contains('cpw4-pinned')) close(card, pointFrom(card, e));
      });
      return card;
    }

    /* ---------- replace each old grid with a new one (same order) ---------- */
    oldGrids.forEach(function (oldGrid) {
      var newGrid = make('div', 'cpw4-grid');
      Array.prototype.slice.call(oldGrid.querySelectorAll('.council-card')).forEach(function (old) {
        var card = build(read(old), cards.length);
        newGrid.appendChild(card);
        cards.push(card);
      });
      oldGrid.parentNode.replaceChild(newGrid, oldGrid);
    });

    if (!cards.length) { console.warn('[contact v4] no cards were built'); return; }
    root.setAttribute('data-cpw4', '1');

    /* ---------- clicks / taps ---------- */
    root.addEventListener('pointerdown', function (e) {
      lastType = e.pointerType || 'mouse';
      var b = e.target.closest && e.target.closest('.cpw4-row, .cpw4-call, .cpw4-btn');
      if (!b) return;
      var rect = b.getBoundingClientRect();
      var s = make('span', 'cpw4-ripple');
      s.style.left = (e.clientX - rect.left) + 'px';
      s.style.top = (e.clientY - rect.top) + 'px';
      b.appendChild(s);
      s.addEventListener('animationend', function () { s.remove(); });
    }, true);

    root.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.cpw4-card');
      if (!card) return;

      var copyBtn = e.target.closest('.cpw4-copy');
      if (copyBtn) {                                    // copy number, keep the card open
        copyText(copyBtn.getAttribute('data-copy'));
        return;
      }
      if (e.target.closest('a')) return;                // call / email / LinkedIn / Instagram work normally

      var isOpen = card.classList.contains('cpw4-open');
      var pinned = card.classList.contains('cpw4-pinned');
      var mouse = (lastType === 'mouse' || lastType === 'pen') && e.detail > 0;
      var pt = pointFrom(card, e);

      if (mouse) {                                      // desktop: hover opens, click pins, click again closes
        if (isOpen && !pinned) card.classList.add('cpw4-pinned');
        else if (isOpen && pinned) close(card, pt);
        else { open(card, pt); card.classList.add('cpw4-pinned'); }
      } else {                                          // touch / keyboard: simple toggle
        if (isOpen) close(card, pt);
        else { open(card, pt); card.classList.add('cpw4-pinned'); }
      }
    });

    /* ---------- global behaviour ---------- */
    document.addEventListener('click', function (e) {
      if (openCard && !openCard.contains(e.target)) close(openCard);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openCard) {
        var c = openCard, t = c.querySelector('.cpw4-toggle');
        close(c);
        if (c.contains(document.activeElement)) t.focus();
      }
    });
    if ('IntersectionObserver' in window) {             // scrolled out of view -> close (helps on phones)
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting && en.target.classList.contains('cpw4-open')) close(en.target);
        });
      });
      cards.forEach(function (c) { io.observe(c); });
    }
    var lastW = window.innerWidth;                      // rotate / resize closes it (ignores mobile address-bar scroll)
    window.addEventListener('resize', function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; if (openCard) close(openCard); }
    });

    console.log('[contact v4] ready, ' + cards.length + ' cards');
  });
})();

















