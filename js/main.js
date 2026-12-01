import { initTabs } from './ui/tabs.js';
import { renderTeori } from './ui/teoriView.js';
import { initSimulasi } from './ui/simulasiView.js';
import { initKuis } from './ui/kuisView.js';

renderTeori(document.getElementById('teori'));
initSimulasi(document.getElementById('simulasi'));
initKuis(document.getElementById('kuis'));
initTabs();

// Animasi dimuat terpisah: kalau gagal, aplikasi tetap berjalan
import('./ui/animasi.js?v=7')
  .then((m) => m.initAnimasi())
  .catch((err) => console.error('Animasi gagal dimuat:', err));