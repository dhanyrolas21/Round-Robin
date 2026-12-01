/**
 * Menghitung metrik dari hasil Round Robin.
 *   TAT = Completion - Arrival
 *   WT  = TAT - Burst
 *   RT  = Waktu pertama dilayani - Arrival
 */
export function hitungMetrik(proses) {
  const baris = proses.map((p) => {
    const tat = p.selesai - p.arrival;
    return {
      pid: p.pid,
      arrival: p.arrival,
      burst: p.burst,
      selesai: p.selesai,
      tat,
      wt: tat - p.burst,
      rt: p.mulaiPertama - p.arrival,
    };
  });
  const rata = (k) => baris.reduce((jumlah, b) => jumlah + b[k], 0) / baris.length;
  return { baris, rata: { tat: rata('tat'), wt: rata('wt'), rt: rata('rt') } };
}

/**
 * Jumlah context switch menurut rumus buku/PDF: CS = jumlah giliran CPU - 1.
 * Untuk satu proses, ini sama dengan ceil(T / q) - 1.
 * Blok "Idle" (CPU menganggur) tidak dihitung sebagai giliran.
 */
export function hitungContextSwitch(gantt) {
  const giliran = gantt.filter((s) => s.pid !== 'Idle').length;
  return Math.max(0, giliran - 1);
}