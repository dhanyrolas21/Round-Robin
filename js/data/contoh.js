// Contoh data bawaan ("input dari dalam").
// Bagian 1: metode/kondisi perhitungan Round Robin.
// Bagian 2: soal dari Mini Riset Kelompok 6 (data dan hasil sesuai PDF).
export const CONTOH = [
  // ================= METODE PERHITUNGAN =================
  {
    nama: 'Metode: Arrival Time sama (semua AT = 0)',
    deskripsi: 'Semua proses tiba di t = 0, jadi urutan antrean sama dengan urutan input. q = 4.',
    quantum: 4,
    proses: [
      { pid: 'P1', arrival: 0, burst: 10 },
      { pid: 'P2', arrival: 0, burst: 4 },
      { pid: 'P3', arrival: 0, burst: 6 },
    ],
  },
  {
    nama: 'Metode: Arrival Time berbeda',
    deskripsi: 'Proses datang bergantian. Proses yang tiba saat CPU sibuk menunggu di ready queue. q = 3.',
    quantum: 3,
    proses: [
      { pid: 'P1', arrival: 0, burst: 5 },
      { pid: 'P2', arrival: 1, burst: 3 },
      { pid: 'P3', arrival: 2, burst: 8 },
      { pid: 'P4', arrival: 3, burst: 6 },
    ],
  },
  {
    nama: 'Metode: Ada CPU idle',
    deskripsi: 'Proses pertama selesai sebelum proses berikutnya tiba, sehingga CPU menganggur (blok Idle di Gantt). q = 2.',
    quantum: 2,
    proses: [
      { pid: 'P1', arrival: 0, burst: 2 },
      { pid: 'P2', arrival: 6, burst: 4 },
      { pid: 'P3', arrival: 7, burst: 3 },
    ],
  },
  {
    nama: 'Metode: Proses tiba tepat saat quantum habis',
    deskripsi: 'P2 tiba di t = 3, tepat saat quantum P1 habis. Proses baru masuk antrean lebih dulu, baru P1 dikembalikan. Lihat kolom "Ready queue setelahnya" langkah 1: P2 lalu P1. q = 3.',
    quantum: 3,
    proses: [
      { pid: 'P1', arrival: 0, burst: 5 },
      { pid: 'P2', arrival: 3, burst: 2 },
    ],
  },
  {
    nama: 'Metode: Quantum sangat besar (mirip FCFS)',
    deskripsi: 'q lebih besar dari semua burst, jadi tidak ada proses yang terpotong dan urutannya seperti FCFS. q = 30.',
    quantum: 30,
    proses: [
      { pid: 'P1', arrival: 0, burst: 8 },
      { pid: 'P2', arrival: 1, burst: 4 },
      { pid: 'P3', arrival: 2, burst: 9 },
    ],
  },
  {
    nama: 'Metode: Quantum sangat kecil (q = 1)',
    deskripsi: 'Setiap proses hanya mendapat 1 satuan waktu per giliran, sehingga context switch sangat banyak.',
    quantum: 1,
    proses: [
      { pid: 'P1', arrival: 0, burst: 4 },
      { pid: 'P2', arrival: 0, burst: 3 },
      { pid: 'P3', arrival: 0, burst: 2 },
    ],
  },
  {
    nama: 'Metode: Burst sama semua',
    deskripsi: 'Semua proses punya burst yang sama, sehingga proses selesai berurutan seperti antrean. q = 3.',
    quantum: 3,
    proses: [
      { pid: 'P1', arrival: 0, burst: 9 },
      { pid: 'P2', arrival: 0, burst: 9 },
      { pid: 'P3', arrival: 0, burst: 9 },
    ],
  },

  // ================= SOAL MINI RISET (sesuai PDF) =================
  {
    nama: 'Soal 1: Gantt chart dan Completion Time (q = 4)',
    deskripsi: 'P1 = 24, P2 = 3, P3 = 3, AT = 0, q = 4. Jawaban PDF: Gantt P1 0–4, P2 4–7, P3 7–10, lalu P1 10–14, 14–18, 18–22, 22–26, 26–30. CT: P1 = 30, P2 = 7, P3 = 10.',
    quantum: 4,
    proses: [
      { pid: 'P1', arrival: 0, burst: 24 },
      { pid: 'P2', arrival: 0, burst: 3 },
      { pid: 'P3', arrival: 0, burst: 3 },
    ],
  },
  {
    nama: 'Soal 2: TAT, WT, dan rata-rata (q = 4)',
    deskripsi: 'Data sama dengan Soal 1. Jawaban PDF: TAT P1 = 30, P2 = 7, P3 = 10 (rata-rata 15,67). WT P1 = 6, P2 = 4, P3 = 7 (rata-rata 5,67).',
    quantum: 4,
    proses: [
      { pid: 'P1', arrival: 0, burst: 24 },
      { pid: 'P2', arrival: 0, burst: 3 },
      { pid: 'P3', arrival: 0, burst: 3 },
    ],
  },
  {
    nama: 'Soal 3: Round Robin vs FCFS (q = 4)',
    deskripsi: 'Data sama dengan Soal 1. Cukup jalankan sekali: kartu "Perbandingan dengan FCFS" muncul otomatis. Jawaban PDF: AWT RR 5,67 vs FCFS 17. Rata-rata RT RR 3,67 vs FCFS 17. Gantt FCFS: P1 0–24, P2 24–27, P3 27–30.',
    quantum: 4,
    proses: [
      { pid: 'P1', arrival: 0, burst: 24 },
      { pid: 'P2', arrival: 0, burst: 3 },
      { pid: 'P3', arrival: 0, burst: 3 },
    ],
  },
  {
    nama: 'Soal 4a: Context switch, q = 25',
    deskripsi: 'Satu proses, process time = 20. CS = ⌈20/25⌉ − 1 = 0. Kartu Context switch harus menampilkan 0.',
    quantum: 25,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 4b: Context switch, q = 10',
    deskripsi: 'Satu proses, process time = 20. CS = ⌈20/10⌉ − 1 = 1. Kartu Context switch harus menampilkan 1.',
    quantum: 10,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 4c: Context switch, q = 4',
    deskripsi: 'Satu proses, process time = 20. CS = ⌈20/4⌉ − 1 = 4. Kartu Context switch harus menampilkan 4.',
    quantum: 4,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 4d: Context switch, q = 1',
    deskripsi: 'Satu proses, process time = 20. CS = ⌈20/1⌉ − 1 = 19. Kartu Context switch harus menampilkan 19.',
    quantum: 1,
    proses: [{ pid: 'P1', arrival: 0, burst: 20 }],
  },
  {
    nama: 'Soal 5: n = 5 proses, q = 15',
    deskripsi: 'Lima proses di ready queue, q = 15. Burst tidak disebut di PDF, dipakai 45 (asumsi). PCPU = 1/5 = 20%. WTmaks = (5 − 1) × 15 = 60 ms: lihat jeda antar giliran tiap proses di tabel Langkah eksekusi (mis. P1 selesai giliran di 15, mulai lagi di 75).',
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