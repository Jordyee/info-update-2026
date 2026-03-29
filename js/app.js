/**
 * app.js
 * ------
 * Modul utama aplikasi Gotcha.
 * Mengatur pengambilan data, transisi fase, dan inisialisasi.
 *
 * Dependensi (harus dimuat sebelum file ini):
 *   - js/detector.js  → detectOS(), detectBrowser(), getResolution(), getLanguage()
 *   - js/battery.js   → fetchBatteryInfo()
 */

'use strict';

/** Durasi loading screen sebelum reveal (dalam milidetik). */
var REVEAL_DELAY_MS = 4000;

/**
 * Kumpulkan semua metadata perangkat dan masukkan ke elemen DOM.
 */
function collectData() {
  document.getElementById('data-os').textContent         = detectOS();
  document.getElementById('data-browser').textContent    = detectBrowser();
  document.getElementById('data-resolution').textContent = getResolution();
  document.getElementById('data-language').textContent   = getLanguage();

  fetchBatteryInfo('data-battery');
}

/**
 * Sembunyikan loading screen dan tampilkan reveal screen.
 */
function reveal() {
  document.getElementById('loading-screen').style.display = 'none';
  document.getElementById('reveal-screen').style.display  = 'block';
  document.title = '\uD83D\uDEA8 Simulasi Keamanan Siber';
}

/**
 * Inisialisasi aplikasi.
 */
window.onload = function () {
  collectData();
  setTimeout(reveal, REVEAL_DELAY_MS);
};
