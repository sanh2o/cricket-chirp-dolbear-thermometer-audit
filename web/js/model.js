export function dolbearC(chirps8s) {
  return 5 + chirps8s;
}
export function arrheniusC(chirps8s, refN = 15, refC = 20, q10 = 2.2) {
  // N = refN * q10^((T - refC)/10) => T = refC + 10 * log(N/refN) / log(q10)
  return refC + 10 * (Math.log(Math.max(0.5, chirps8s) / refN) / Math.log(q10));
}
