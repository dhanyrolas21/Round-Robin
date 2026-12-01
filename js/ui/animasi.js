/**
 * Animasi tombol: cahaya sorot, riak, jelly, ledakan partikel/konfeti,
 * pil navbar yang meluncur, dan konfeti saat level atau kuis selesai.
 * Tidak mengubah logika aplikasi.
 */
const WARNA = ['#1fa855', '#f59e0b', '#8ccbe0', '#f3a6a0', '#c7b8ee', '#ffd54a', '#9bdcb8'];
const kurangGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const acak = (a, b) => a + Math.random() * (b - a);

export function initAnimasi() {
  pasangTombol();
  pasangNavbar();
  pasangKuis();
}

// ---------- Partikel ----------
// bentuk: 'titik' | 'kertas' (konfeti) | 'bintang'
function ledakan(x, y, { jumlah = 10, jarak = 70, bentuk = 'titik', ukuran = 7 } = {}) {
  if (kurangGerak) return;
  for (let i = 0; i < jumlah; i++) {
    const el = document.createElement('span');
    el.className = 'partikel';
    const warna = WARNA[Math.floor(Math.random() * WARNA.length)];
    const w = ukuran * acak(0.7, 1.5);

    if (bentuk === 'bintang') {
      el.textContent = '✦';
      el.style.fontSize = `${w}px`;
      el.style.color = warna;
    } else {
      el.style.width = `${w}px`;
      el.style.height = `${bentuk === 'kertas' ? w * 0.5 : w}px`;
      el.style.background = warna;
      el.style.borderRadius = bentuk === 'kertas' ? '2px' : '50%';
    }
    document.body.appendChild(el);

    const sudut = (Math.PI * 2 * i) / jumlah + acak(-0.3, 0.3);
    const jr = jarak * acak(0.6, 1.3);
    const dx = Math.cos(sudut) * jr;
    const dy = Math.sin(sudut) * jr + (bentuk === 'kertas' ? jarak * 0.6 : 0); // konfeti jatuh
    const putar = acak(-720, 720);

    el.animate(
      [
        { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(1) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx}px, ${y + dy}px) translate(-50%, -50%) scale(.3) rotate(${putar}deg)`, opacity: 0 },
      ],
      { duration: acak(650, 1100), easing: 'cubic-bezier(.15, .8, .3, 1)' }
    ).onfinish = () => el.remove();
  }
}

// ---------- Efek di semua tombol ----------
function pasangTombol() {
  function buatRiak(tombol, x, y) {
    const r = tombol.getBoundingClientRect();
    const d = Math.max(r.width, r.height) * 2;
    const el = document.createElement('span');
    el.className = 'ripple';
    el.style.width = el.style.height = `${d}px`;
    el.style.left = `${x - r.left - d / 2}px`;
    el.style.top = `${y - r.top - d / 2}px`;
    tombol.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  // Tombol gepeng lalu membal (jelly)
  function jelly(tombol) {
    if (kurangGerak) return;
    const k = tombol.matches('.opsi') ? 0.35 : 1;
    const s = (a, b) => `scale(${1 + a * k}, ${1 + b * k})`;
    tombol.animate(
      [
        { transform: 'scale(1, 1)' },
        { transform: s(0.22, -0.22) },
        { transform: s(-0.14, 0.16) },
        { transform: s(0.08, -0.06) },
        { transform: s(-0.03, 0.03) },
        { transform: 'scale(1, 1)' },
      ],
      { duration: 650, easing: 'ease-out' }
    );
  }

  function cincin(tombol) {
    if (kurangGerak) return;
    tombol.animate(
      [{ boxShadow: '0 0 0 0 rgba(22, 138, 72, .6)' }, { boxShadow: '0 0 0 20px rgba(22, 138, 72, 0)' }],
      { duration: 700, easing: 'ease-out' }
    );
  }

  // Cahaya sorot mengikuti kursor
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest && e.target.closest('button');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', `${e.clientX - r.left}px`);
    t.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  // Riak saat ditekan
  document.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('button');
    if (!t || t.disabled) return;
    buatRiak(t, e.clientX, e.clientY);
  });

  // Jelly, cincin, dan partikel saat klik dilepas
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t || t.disabled) return;

    let x = e.clientX;
    let y = e.clientY;
    if (e.detail === 0) { // ditekan lewat keyboard
      const r = t.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
      buatRiak(t, x, y);
    }

    jelly(t);

    if (t.matches('.btn.utama')) {
      cincin(t);
      ledakan(x, y, { jumlah: 22, jarak: 120, bentuk: 'kertas', ukuran: 9 });
    } else if (t.matches('.tab')) {
      ledakan(x, y, { jumlah: 8, jarak: 62, bentuk: 'bintang', ukuran: 14 });
    } else if (t.matches('.hapus')) {
      ledakan(x, y, { jumlah: 6, jarak: 42, ukuran: 5 });
    } else if (t.matches('.opsi')) {
      ledakan(x, y, { jumlah: 7, jarak: 52, ukuran: 6 });
    } else if (t.matches('.t-chip-k')) {
      ledakan(x, y, { jumlah: 6, jarak: 50, bentuk: 'bintang', ukuran: 13 });
    } else {
      ledakan(x, y, { jumlah: 10, jarak: 66, ukuran: 7 });
    }
  });
}

// ---------- Navbar: pil meluncur, arah halaman, konfeti level ----------
function pasangNavbar() {
  const peta = document.querySelector('.peta');
  if (!peta) return;
  const tabs = [...peta.querySelectorAll('.tab')];

  const pil = document.createElement('span');
  pil.className = 'tab-pill';
  pil.setAttribute('aria-hidden', 'true');
  peta.prepend(pil);
  peta.classList.add('ada-pil');

  const indeksAktif = () => tabs.findIndex((t) => t.classList.contains('aktif'));
  let indeksLama = indeksAktif();
  const sudahDirayakan = new Set();

  function posisikan() {
    const aktif = tabs[indeksAktif()];
    if (!aktif) return;
    pil.style.width = `${aktif.offsetWidth}px`;
    pil.style.height = `${aktif.offsetHeight}px`;
    pil.style.transform = `translate(${aktif.offsetLeft}px, ${aktif.offsetTop}px)`;
  }

  function arahHalaman() {
    const baru = indeksAktif();
    if (baru < 0 || baru === indeksLama) return;

    if (!kurangGerak) { // pil melar saat meluncur
      pil.animate(
        [{ scale: '1 1' }, { scale: '1.14 .86' }, { scale: '.96 1.06' }, { scale: '1 1' }],
        { duration: 550, easing: 'ease-out' }
      );
    }

    const panel = document.getElementById(tabs[baru].dataset.target);
    panel.classList.remove('dari-kanan', 'dari-kiri');
    void panel.offsetWidth;
    panel.classList.add(baru > indeksLama ? 'dari-kanan' : 'dari-kiri');
    panel.addEventListener('animationend', () => panel.classList.remove('dari-kanan', 'dari-kiri'), { once: true });
    indeksLama = baru;
  }

  // Level baru selesai: konfeti keluar dari lingkaran angka
  function rayakan() {
    tabs.forEach((t) => {
      if (t.classList.contains('sudah') && !sudahDirayakan.has(t)) {
        sudahDirayakan.add(t);
        const n = t.querySelector('.node').getBoundingClientRect();
        ledakan(n.left + n.width / 2, n.top + n.height / 2, { jumlah: 26, jarak: 100, bentuk: 'kertas', ukuran: 8 });
        ledakan(n.left + n.width / 2, n.top + n.height / 2, { jumlah: 8, jarak: 70, bentuk: 'bintang', ukuran: 16 });
      }
    });
  }

  new MutationObserver(() => { posisikan(); arahHalaman(); rayakan(); })
    .observe(peta, { attributes: true, attributeFilter: ['class'], subtree: true });

  pil.style.transition = 'none';
  posisikan();
  requestAnimationFrame(() => requestAnimationFrame(() => { pil.style.transition = ''; }));

  window.addEventListener('resize', () => {
    pil.style.transition = 'none';
    posisikan();
    requestAnimationFrame(() => { pil.style.transition = ''; });
  });
  window.addEventListener('load', posisikan);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(posisikan);
}

// ---------- Kuis: konfeti saat skor muncul ----------
function pasangKuis() {
  const kuis = document.getElementById('kuis');
  if (!kuis) return;

  new MutationObserver(() => {
    const skor = kuis.querySelector('#skor');
    if (!skor || skor.hidden || skor.dataset.konfeti) return;
    skor.dataset.konfeti = '1';

    const m = (skor.querySelector('b')?.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
    const bagus = m && Number(m[1]) / Number(m[2]) >= 0.6;

    setTimeout(() => {
      const r = skor.getBoundingClientRect();
      const y = Math.min(Math.max(r.top + 60, 90), window.innerHeight - 90);
      ledakan(r.left + r.width / 2, y, {
        jumlah: bagus ? 44 : 14, jarak: bagus ? 240 : 110, bentuk: 'kertas', ukuran: 9,
      });
    }, 500);
  }).observe(kuis, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
}