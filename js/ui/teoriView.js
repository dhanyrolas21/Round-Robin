import { TEORI } from '../data/teori.js';

const daftar = (items, kelas) =>
  `<ul class="daftar-ceklis ${kelas}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export function renderTeori(root) {
  root.innerHTML = `
    <div class="tl-grid">

      <!-- Kolom utama -->
      <div class="tl-main">
        <div class="card ungu">
          <h2>Apa itu Round Robin?</h2>
          <p>${TEORI.pengantar}</p>
          <div class="callout">${TEORI.analogi}</div>
        </div>

        <div class="tl-2">
          <div class="card sky">
            <h3>Cara kerja</h3>
            <ol class="langkah">${TEORI.langkah.map((l) => `<li>${l}</li>`).join('')}</ol>
          </div>
          <div class="card pink">
            <h3>Rumus</h3>
            ${TEORI.rumus.map((r) => `
              <div class="rumus">
                <b>${r.nama}</b>
                <code>${r.rumus}</code>
                <small>${r.arti}</small>
              </div>`).join('')}
          </div>
        </div>

        <div class="tl-2">
          ${TEORI.quantum.map((q, i) => `
            <div class="card ${i === 0 ? 'peach' : 'mint'}">
              <h3>${q.ikon ?? ''} ${q.judul}</h3>
              <p>${q.isi}</p>
            </div>`).join('')}
        </div>

        <div class="tl-2">
          <div class="card mint"><h3>Kelebihan</h3>${daftar(TEORI.kelebihan, 'plus')}</div>
          <div class="card peach"><h3>Kekurangan</h3>${daftar(TEORI.kekurangan, 'minus')}</div>
        </div>
      </div>

      <!-- Kolom samping (menempel saat scroll) -->
      <aside class="tl-side">
        <div class="card kuning">
          <h3>Istilah penting</h3>
          <dl class="tl-istilah">
            ${TEORI.istilah.map((i) => `<div><dt>${i.istilah}</dt><dd>${i.arti}</dd></div>`).join('')}
          </dl>
        </div>

        <div class="card mint tl-cta">
          <h3>Sudah paham?</h3>
          <p>Coba hitung sendiri di halaman Simulasi.</p>
          <button type="button" class="btn utama" data-pindah="simulasi">Buka Simulasi</button>
        </div>
      </aside>

    </div>`;
}