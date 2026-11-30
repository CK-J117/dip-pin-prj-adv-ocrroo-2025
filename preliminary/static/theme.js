
document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const theme = btn.getAttribute('href').split('theme=')[1] || '';

    document.body.setAttribute('data-theme', theme);

    // Update .active class
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update URL without reloading
    history.pushState({}, '', '/?theme=' + theme);

    // Update hidden input so video form preserves theme
    const hidden = document.querySelector('input[name="theme"]');
    if (hidden) hidden.value = theme;
  });
});

// Handle browser back/forward
window.addEventListener('popstate', () => {
  const theme = new URLSearchParams(location.search).get('theme') || '';
  document.body.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-btn').forEach(b => {
    const t = b.getAttribute('href').split('theme=')[1] || '';
    b.classList.toggle('active', t === theme);
  });
});

async function grabOcr() {
  const player = document.getElementById("player");
  if (!player) return;
  if (player.ended) return;
  if (player.readyState < 2) return;
  if (player.seeking) return;
  const t = player.currentTime;
  const res = await fetch(`/video/${player.dataset.vid}/frame/${t.toFixed(2)}/ocr`);
  if (!res.ok) {
    document.getElementById("ocr-text").textContent = `Error: ${res.status}`;
    return;
  }
  const data = await res.json();
  if (!data.text) {
    document.getElementById("ocr-text").textContent = "(no text detected)";
    return;
  }
  document.getElementById("ocr-text").textContent = data.text;
}

// Button
document.getElementById("ocr-btn").addEventListener("click", grabOcr);

// Pause
document.getElementById("player").addEventListener("pause", (e) => {
  grabOcr();
});

