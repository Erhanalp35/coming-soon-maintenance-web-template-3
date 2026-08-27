(() => {
  'use strict';
  document.documentElement.classList.add('v2-ready');
  const v2Style = document.createElement('link'); v2Style.rel = 'stylesheet'; v2Style.href = 'assets/css/v2.css'; document.head.append(v2Style);
  const root = document.documentElement, toggle = document.querySelector('.theme'), key = 'northstar-theme';
  try { root.dataset.theme = localStorage.getItem(key) || root.dataset.theme; } catch (_) {}
  const paint = () => { if (toggle) { toggle.textContent = root.dataset.theme === 'dark' ? '[ MODE: DARK ]' : '[ MODE: LIGHT ]'; toggle.setAttribute('aria-label', `Terminal theme: ${root.dataset.theme}. Activate to switch`); toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark')); } };
  paint(); toggle?.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; paint(); try { localStorage.setItem(key, root.dataset.theme); } catch (_) {} });
  const copy = document.querySelector('.copy'), feedback = document.querySelector('.copied');
  copy?.addEventListener('click', async () => { const command = copy.dataset.copy || ''; try { await navigator.clipboard.writeText(command); if (feedback) feedback.textContent = 'COMMAND COPIED.'; } catch (_) { if (feedback) feedback.textContent = `COPY MANUALLY: ${command}`; } });
  // Change this value to your real production deployment date.
  const launchDate = new Date('2026-09-30T18:00:00');
  if (Number.isNaN(launchDate.getTime())) launchDate.setTime(Date.now());
  let timerId;
  const tick = () => { const remaining = Math.max(0, launchDate.getTime() - Date.now()); const values = [Math.floor(remaining / 864e5), Math.floor(remaining / 36e5) % 24, Math.floor(remaining / 6e4) % 60, Math.floor(remaining / 1e3) % 60]; document.querySelectorAll('[data-time]').forEach((node, index) => { node.textContent = String(values[index] ?? 0).padStart(2, '0'); }); if (remaining === 0) { clearInterval(timerId); const eta = document.querySelector('.eta'); if (eta) eta.textContent = 'DEPLOYMENT COMPLETE'; } };
  tick(); timerId = setInterval(tick, 1000);
})();
