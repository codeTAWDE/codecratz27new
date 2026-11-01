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
    const targetDate = new Date('2026-11-30T11:00:00+05:30').getTime();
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
     05. PROBLEM STATEMENTS MODAL (Instruction 4)
     Title -> 1. Problem Description -> 2. Desired Solution Features ->
     3. Brownie Point Features -> 4. Recommend Techstack -> Register (LEFT) & Close (RIGHT)
     ========================================================================== */
  function initProblemModal() {
    const modal = document.getElementById('problem-modal');
    const modalContainer = modal ? modal.querySelector('.modal-container') : null;
    const closeBtn = document.getElementById('modal-close');
    const bottomCloseBtn = document.getElementById('modal-bottom-close');
    const openBtns = document.querySelectorAll('.view-problem-btn');

    const trackBadgeEl = document.getElementById('modal-track-badge');
    const trackTitleEl = document.getElementById('modal-track-title');
    const fullDescEl = document.getElementById('modal-full-desc');
    const desiredFeaturesEl = document.getElementById('modal-desired-features');
    const brownieFeaturesEl = document.getElementById('modal-brownie-features');
    const techstackEl = document.getElementById('modal-techstack');
    const modalRegBtn = document.getElementById('modal-register-btn');

    if (!modal || !window.CODECRATZ_DATA) return;

    openBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const problemId = btn.getAttribute('data-problem-id');
        const problem = window.CODECRATZ_DATA.problemStatements.find((p) => p.id === problemId);
        if (!problem) return;

        if (trackBadgeEl) {
          trackBadgeEl.textContent = problem.trackLabel || `TRACK ${problem.id}`;
        }
        if (trackTitleEl) trackTitleEl.textContent = problem.title;
        if (fullDescEl) fullDescEl.textContent = problem.description;

        if (modalRegBtn) {
          modalRegBtn.href = problem.registrationLink || window.CODECRATZ_DATA.event.googleFormGeneral || "https://forms.gle/4SUvZV3XW7ZuRMXdA";
        }

        if (modalContainer) {
          modalContainer.classList.remove('modal-theme-cyan', 'modal-theme-purple', 'modal-theme-green', 'modal-theme-pink');
          if (problem.tagColor) {
            modalContainer.classList.add(`modal-theme-${problem.tagColor}`);
          }
        }

        if (desiredFeaturesEl && Array.isArray(problem.desiredSolutionFeatures)) {
          desiredFeaturesEl.innerHTML = problem.desiredSolutionFeatures
            .map((item) => `<li><span class="bullet-arrow">▹</span><span>${item}</span></li>`)
            .join('');
        }

        if (brownieFeaturesEl && Array.isArray(problem.browniePointFeatures)) {
          brownieFeaturesEl.innerHTML = problem.browniePointFeatures
            .map((item) => `<li><span class="bullet-arrow gold">★</span><span>${item}</span></li>`)
            .join('');
        }

        if (techstackEl) {
          techstackEl.innerHTML = `<span class="techstack-text">${problem.recommendedTechstack || ''}</span>`;
        }

        modal.classList.add('open');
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
    if (bottomCloseBtn) bottomCloseBtn.addEventListener('click', closeModal);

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

        modal.classList.add('open');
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
    const duration = 3000;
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
