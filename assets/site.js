(() => {
  const header = document.querySelector('.header');
  const menu = document.getElementById('menu');
  const toggle = document.querySelector('.hamburger');
  const article = document.querySelector('.article');

  if (menu && toggle) {
    function setMenu(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }
    toggle.addEventListener('click', () => {
      const open = !menu.classList.contains('open');
      setMenu(open);
      if (open) menu.querySelector('a').focus({preventScroll: true});
    });
    document.addEventListener('click', e => {
      if (!toggle.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('focusin', e => {
      if (!header.contains(e.target)) setMenu(false);
    });
    matchMedia('(max-width: 670px)').addEventListener('change', () => setMenu(false));
  }

  if (menu && 'IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('appearing');
        reveal.unobserve(entry.target);
        entry.target.addEventListener('animationend', () => entry.target.classList.remove('appearing'), {once: true});
      }
    });
    document.querySelectorAll('.card, .skills article, .steps article').forEach(item => reveal.observe(item));
  }

  // Preserve links from both PDFs, including destinations inside a collapsed project.
  function expandDestination() {
    let target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    let parent = target.closest('details');
    if (parent && !parent.open) {
      parent.open = true;
      requestAnimationFrame(() => target.scrollIntoView({block: 'start', behavior: 'instant'}));
    }
  }
  expandDestination();
  addEventListener('hashchange', expandDestination);

  const nav = Array.from(document.querySelectorAll(article ? '.toc a[href^="#"]' : '#menu a[href^="#"]'));
  const sections = nav.map(a => document.getElementById(a.hash.slice(1)));
  let queued = false;
  function highlight() {
    queued = false;
    const threshold = article ? Math.min(170, innerHeight * 0.24) : Math.max(110, innerHeight * 0.28);
    let current = article ? -1 : 0;
    sections.forEach((node, i) => {
      if (node && node.getBoundingClientRect().top <= threshold) current = i;
    });
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4) current = nav.length - 1;
    nav.forEach((el, i) => {
      if (i === current) el.setAttribute('aria-current', 'location');
      else el.removeAttribute('aria-current');
    });
  }
  function queue() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(highlight);
    }
  }
  addEventListener('scroll', queue, {passive: true});
  addEventListener('resize', queue);
  addEventListener('pageshow', queue);
  document.querySelectorAll('details').forEach(d => d.addEventListener('toggle', queue));
  document.fonts.ready.then(queue);
  highlight();

  const dialog = document.querySelector('dialog');
  if (dialog && dialog.showModal) {
    const addressLink = document.querySelector('[data-contact]');
    if (addressLink) {
      addressLink.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.showModal();
      });
    } else {
      const image = dialog.querySelector('img');
      document.querySelectorAll('.photo').forEach(link => {
        link.addEventListener('click', e => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          image.alt = link.querySelector('img').alt;
          image.src = link.href;
          dialog.showModal();
          const viewport = dialog.querySelector('.image-viewport');
          if (viewport) viewport.scrollLeft = 0;
        });
      });
    }
    dialog.querySelector('button[aria-label="닫기"], [data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      const status = dialog.querySelector('[role=status]');
      if (status) status.textContent = '';
    });
  }

  const address = document.querySelector('.address');
  if (address) document.querySelectorAll('[data-copy]').forEach(button => {
    const status = button.closest('dd, dialog').querySelector('[role=status]');
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        status.textContent = '이메일 주소를 복사했습니다.';
      } catch {
        if (!dialog.open && dialog.showModal) dialog.showModal();
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        dialog.querySelector('[role=status]').textContent = '선택한 주소를 복사해 주세요.';
      }
      timer = setTimeout(() => { status.textContent = ''; }, 3000);
    });
  });
})();
