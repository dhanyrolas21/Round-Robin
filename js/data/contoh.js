// Contoh data bawaan ("input dari dalam").
export const CONTOH = [
  {
    nama: 'Contoh dasar (4 proses)',
    deskripsi: 'Proses datang bergantian, quantum 3. Cocok untuk memahami alur dasar.',
    quantum: 3,
    proses: [
      { pid: 'P1', arrival: 0, burst: 5 },
      { pid: 'P2', arrival: 1, burst: 3 },
      { pid: 'P3', arrival: 2, burst: 8 },
      { pid: 'P4', arrival: 3, burst: 6 },
    ],
  },
  {
    nama: 'Datang bersamaan',
    deskripsi: 'Semua proses tiba di waktu 0, jadi urutan antrean sama dengan urutan input.',
    quantum: 4,
    proses: [
      { pid: 'P1', arrival: 0, burst: 10 },
      { pid: 'P2', arrival: 0, burst: 4 },
      { pid: 'P3', arrival: 0, burst: 6 },
    ],
  },
  {
    nama: 'Ada CPU idle',
    deskripsi: 'Proses pertama selesai sebelum proses berikutnya tiba, sehingga CPU menganggur.',
    quantum: 2,
    proses: [
      { pid: 'P1', arrival: 0, burst: 2 },
      { pid: 'P2', arrival: 6, burst: 4 },
      { pid: 'P3', arrival: 7, burst: 3 },
    ],
  },
  {
    nama: 'Quantum sangat besar (mirip FCFS)',
    deskripsi: 'Data sama dengan contoh dasar, tetapi quantum 20. Bandingkan hasilnya!',
    quantum: 20,
    proses: [
      { pid: 'P1', arrival: 0, burst: 5 },
      { pid: 'P2', arrival: 1, burst: 3 },
      { pid: 'P3', arrival: 2, burst: 8 },
      { pid: 'P4', arrival: 3, burst: 6 },
    ],
  },

  // ---------- Soal dari Mini Riset Kelompok 6 ----------
  {
    nama: 'Soal 1 dan 2: RR q = 4',
    deskripsi: 'P1 = 24, P2 = 3, P3 = 3, semua tiba di t = 0. Cari CT, TAT, WT.',
    quantum: 4,
    proses: [
      { pid: 'P1', arrival: 0, burst: 24 },
      { pid: 'P2', arrival: 0, burst: 3 },
      { pid: 'P3', arrival: 0, burst: 3 },
    ],
  },
  {
    nama: 'Soal 3: FCFS (q = 30)',
    deskripsi: 'Data sama dengan Soal 1, q sangat besar sehingga mirip FCFS.',
    quantum: 30,
    proses: [
      { pid: 'P1', arrival: 0, burst: 24 },
      { pid: 'P2', arrival: 0, burst: 3 },
      { pid: 'P3', arrival: 0, burst: 3 },
    ],
  },
  {
    nama: 'Soal 4: satu proses, q = 25 (CS 0)',
    deskripsi: 'Satu proses burst 20. Context switch = giliran − 1.',
    quantum: 25,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 4: satu proses, q = 10 (CS 1)',
    deskripsi: 'Satu proses burst 20 dengan q = 10.',
    quantum: 10,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 4: satu proses, q = 4 (CS 4)',
    deskripsi: 'Satu proses burst 20 dengan q = 4.',
    quantum: 4,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 4: satu proses, q = 1 (CS 19)',
    deskripsi: 'Satu proses burst 20 dengan q = 1.',
    quantum: 1,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 5: 5 proses, q = 15',
    deskripsi: 'Lima proses burst 45. Jeda antar giliran tiap proses = (n − 1) × q = 60.',
    quantum: 15,
    proses: [
      { pid: 'P1', arrival: 0, burst: 45 },
      { pid: 'P2', arrival: 0, burst: 45 },
      { pid: 'P3', arrival: 0, burst: 45 },
      { pid: 'P4', arrival: 0, burst: 45 },
      { pid: 'P5', arrival: 0, burst: 45 },
    ],
  },
];