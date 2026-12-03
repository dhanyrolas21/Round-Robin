import { roundRobin } from './roundRobin.js';
import { hitungMetrik, hitungContextSwitch } from './metrics.js';

/**
 * FCFS = Round Robin dengan quantum sebesar burst terbesar:
 * tidak ada proses yang terpotong, urutan menurut kedatangan.
 */
export function hitungFCFS(proses) {
  const q = Math.max(...proses.map((p) => p.burst));
  const h = roundRobin(proses, q);
  return {
    gantt: h.gantt,
    metrik: hitungMetrik(h.proses),
    cs: hitungContextSwitch(h.gantt),
  };
}