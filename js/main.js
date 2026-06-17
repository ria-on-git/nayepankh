/* ============================================================
   NayePankh Foundation – main.js
   ============================================================ */

'use strict';

/*--- api config ---*/
const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000/api'
  : '/api';

if (window.location.hostname === 'localhost') {
  console.log('🔗 API URL:', API_URL);
}

/* ── Helpers ──────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── Toast ────────────────────────────────────────────────── */
function showToast(msg, duration = 3000) {
  const toast = $('#toast');
  const msgEl = $('#toastMsg');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── Dark Mode ────────────────────────────────────────────── */
(function initDarkMode() {
  const btn = $('#darkToggle');
  const icon = btn?.querySelector('i');
  const saved = localStorage.getItem('np-theme');

  function applyDark(on) {
    document.body.classList.toggle('dark', on);
    if (icon) {
      icon.className = on ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyDark(saved ? saved === 'dark' : prefersDark);

  btn?.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('np-theme', isDark ? 'dark' : 'light');
  });
})();

/* ── Navbar: scroll shadow + active link ─────────────────── */
(function initNavbar() {
  const navbar = $('#navbar');
  const links = $$('.nav-links a');

  function onScroll() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 10);

    let current = '';
    $$('section[id], div[id]').forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile Nav ───────────────────────────────────────────── */
(function initMobileNav() {
  const hamburger = $('#hamburger');
  const mobileNav = $('#mobileNav');

  function close() {
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileNav?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  $$('.mobile-link').forEach(a => a.addEventListener('click', close));

  document.addEventListener('click', e => {
    if (!hamburger?.contains(e.target) && !mobileNav?.contains(e.target)) close();
  });
})();

/* ── Back to Top ──────────────────────────────────────────── */
(function initBackTop() {
  const btn = $('#backTop');
  window.addEventListener('scroll', () => {
    btn?.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── Scroll-Reveal ────────────────────────────────────────── */
(function initReveal() {
  const els = $$('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
})();

/* ── Animated Counters ────────────────────────────────────── */
(function initCounters() {
  const els = $$('.stat-num');
  if (!els.length) return;

  function formatNum(n, suffix = '') {
    if (n >= 100000) return (n / 100000).toFixed(n % 100000 === 0 ? 0 : 1) + ' Lakh' + suffix;
    if (n >= 1000) return (n / 1000).toFixed(0) + 'K' + suffix;
    return n + suffix;
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(eased * target);
      el.textContent = formatNum(current, t >= 1 ? suffix : '');
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  els.forEach(el => io.observe(el));
})();

/* ── Lightbox (with event delegation for dynamic items) ── */
(function initLightbox() {
  const lb = $('#lightbox');
  const lbImg = $('#lightboxImg');
  const lbClose = $('#lightboxClose');

  function open(src) {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb?.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Use event delegation for all clickable image cards
  document.addEventListener('click', function(e) {
    const card = e.target.closest('.cert-card, .media-card, .gallery-item');
    if (!card) return;
    
    const img = card.dataset.img || card.querySelector('img')?.src;
    if (img) open(img);
  });

  lbClose?.addEventListener('click', close);
  lb?.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ── Certificate Scroll (drag) ────────────────────────────── */
(function initCertDrag() {
  const scroll = $('#certsScroll');
  if (!scroll) return;

  let isDown = false, startX, scrollLeft;

  scroll.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX - scroll.offsetLeft;
    scrollLeft = scroll.scrollLeft;
  });
  document.addEventListener('mouseup', () => { isDown = false; });
  scroll.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scroll.offsetLeft;
    scroll.scrollLeft = scrollLeft - (x - startX);
  });
})();

/* ── Volunteer Form ───────────────────────────────────────── */
(function initForm() {
  const form = $('#volunteerForm');
  const wrap = $('#volunteerFormWrap');
  const success = $('#formSuccess');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('vName')?.value.trim();
    const email = document.getElementById('vEmail')?.value.trim();
    const phone = document.getElementById('vPhone')?.value.trim();
    const city = document.getElementById('vCity')?.value.trim();
    const position = document.getElementById('vRole')?.value;

    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(el => {
      if (!el.value.trim()) {
        el.style.borderColor = '#ef4444';
        valid = false;
        el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
      }
    });
    
    if (!valid) {
      showToast('Please fill in all required fields.');
      return;
    }

    const volunteerData = { name, email, phone: phone || null, city: city || null, position: position || null };

    const btn = form.querySelector('.form-submit');
    const originalText = btn.textContent;
    btn.textContent = 'Submitting…';
    btn.disabled = true;

    try {
      const response = await fetch(`${API_URL}/volunteers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(volunteerData)
      });

      const data = await response.json();

      if (response.ok) {
        if (wrap) wrap.style.display = 'none';
        if (success) success.style.display = 'block';
        showToast('✅ Application submitted! We\'ll be in touch soon. 🎉');
        form.reset();
      } else {
        showToast('❌ Error: ' + (data.error || 'Submission failed'));
        btn.textContent = originalText;
        btn.disabled = false;
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showToast('❌ Network error. Please try again.');
      btn.textContent = originalText;
      btn.disabled = false;
    }
  });
})();

/* ── Donate Buttons ───────────────────────────────────────── */
(function initDonate() {
  function handleDonate() {
    window.location.href = 'donate.html';
  }

  $('#donateBtn')?.addEventListener('click', handleDonate);
  $('#donateNavBtn')?.addEventListener('click', handleDonate);
  $('#donateNavMobile')?.addEventListener('click', handleDonate);
})();

/* ── Smooth scroll for anchor links ──────────────────────── */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  const offset = 80;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
});

/* ─── Chatbot ─────────────────────────────────────────────────── */
(function initChatbot() {
  const toggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const close = document.getElementById('chatClose');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('chatSend');
  const messages = document.getElementById('chatMessages');
  const badge = document.querySelector('.chat-badge');

  function toggleChat() {
    const isOpen = chatWindow.classList.toggle('open');
    toggle.classList.toggle('active');

    const icon = toggle.querySelector('i');
    if (isOpen) {
      icon.className = 'fas fa-times';
      badge.style.display = 'none';
      setTimeout(() => input.focus(), 300);
    } else {
      icon.className = 'fas fa-comment-dots';
    }
  }

  toggle?.addEventListener('click', toggleChat);
  close?.addEventListener('click', toggleChat);

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';
    input.disabled = true;
    send.disabled = true;

    showTyping(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      const data = await response.json();
      showTyping(false);
      addMessage(data.reply || 'Sorry, I could not process that.', 'bot');
    } catch (error) {
      console.error('Chat error:', error);
      showTyping(false);
      addMessage('💬 I\'m having trouble connecting. Please email us at contact@nayepankh.com or try again later.', 'bot');
    } finally {
      input.disabled = false;
      send.disabled = false;
      input.focus();
    }
  }

  function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = `<div class="msg-content">${text}</div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping(show) {
    let typing = document.querySelector('.chat-typing');
    if (show) {
      if (!typing) {
        typing = document.createElement('div');
        typing.className = 'chat-typing';
        typing.innerHTML = '<span></span><span></span><span></span>';
        messages.appendChild(typing);
      }
      typing.classList.add('show');
    } else if (typing) {
      typing.classList.remove('show');
      setTimeout(() => typing.remove(), 400);
    }
    messages.scrollTop = messages.scrollHeight;
  }

  send?.addEventListener('click', sendMessage);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
})();

/* ─── Load Impact Gallery from Admin ────────────────────────── */
(async function loadImpactGallery() {
  try {
    let grid = document.getElementById('impactGalleryGrid');
    
    // If container doesn't exist, find or create one
    if (!grid) {
      const existingGrid = document.querySelector('.media-grid');
      if (existingGrid && !existingGrid.id) {
        grid = existingGrid;
        grid.id = 'impactGalleryGrid';
      } else {
        const gallerySection = document.getElementById('gallery');
        if (!gallerySection) {
          console.log('No gallery section found');
          return;
        }
        
        grid = document.createElement('div');
        grid.id = 'impactGalleryGrid';
        grid.className = 'media-grid gallery-grid';
        
        const subtitle = gallerySection.querySelector('.section-sub');
        if (subtitle) {
          subtitle.after(grid);
        } else {
          const title = gallerySection.querySelector('.section-title');
          if (title) title.after(grid);
          else gallerySection.appendChild(grid);
        }
      }
    }

    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;padding:40px;text-align:center;">
        <i class="fas fa-spinner fa-spin" style="font-size:2rem;color:var(--accent);"></i>
        <p style="margin-top:12px;color:var(--text-muted);">Loading gallery...</p>
      </div>
    `;

    const response = await fetch(`${API_URL}/gallery`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const images = await response.json();
    
    if (!images || images.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;padding:40px;text-align:center;">
          <i class="fas fa-images" style="font-size:2rem;color:var(--text-muted);opacity:0.3;"></i>
          <p style="margin-top:8px;color:var(--text-muted);">No images uploaded yet. Visit the admin panel to add some!</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = images.map(img => `
      <div class="media-card gallery-item" data-img="${img.url}">
        <div class="media-img">
          <img src="${img.url}" alt="${img.caption || 'Gallery image'}" loading="lazy">
          <span class="media-source-badge">${img.category || 'Impact'}</span>
        </div>
        <div class="media-body">
          <h4>${img.caption || 'NayePankh Impact'}</h4>
          <div class="media-meta">
            <i class="fas fa-calendar-days"></i> 
            ${img.uploaded_at ? new Date(img.uploaded_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : 'Latest'}
          </div>
        </div>
      </div>
    `).join('');

    console.log(`✅ Gallery loaded: ${images.length} images`);

  } catch (err) {
    console.error('Gallery load failed:', err);
    const grid = document.getElementById('impactGalleryGrid');
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;padding:40px;text-align:center;">
          <i class="fas fa-exclamation-circle" style="font-size:2rem;color:#ef4444;"></i>
          <p style="margin-top:8px;color:var(--text-muted);">Failed to load gallery. Please try again later.</p>
        </div>
      `;
    }
  }
})();