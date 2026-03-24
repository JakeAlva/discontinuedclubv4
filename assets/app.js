
(function () {
  const toggle = document.querySelector('[data-mobile-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  function formatCountdown(distance) {
    if (distance <= 0) return 'LIVE';
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);
    const pad = (n) => String(n).padStart(2, '0');
    return `${days}D : ${pad(hours)}H : ${pad(minutes)}M : ${pad(seconds)}S`;
  }

  document.querySelectorAll('[data-countdown-target]').forEach(function (el) {
    const targetTime = new Date(el.getAttribute('data-countdown-target')).getTime();
    function update() {
      const distance = targetTime - Date.now();
      el.textContent = formatCountdown(distance);
      const liveTarget = el.closest('[data-live-target]');
      if (distance <= 0 && liveTarget) {
        liveTarget.textContent = 'LIVE';
      }
    }
    update();
    setInterval(update, 1000);
  });
})();
