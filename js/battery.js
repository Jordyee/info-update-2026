/**
 * battery.js
 * ----------
 * Modul untuk membaca status baterai perangkat
 * menggunakan Battery Status API (opsional, tidak semua browser mendukung).
 */

'use strict';

/**
 * Ambil informasi baterai dan masukkan ke elemen DOM.
 * @param {string} elementId - ID elemen DOM target untuk menampilkan data baterai.
 */
function fetchBatteryInfo(elementId) {
  var el = document.getElementById(elementId);

  if (!el) return;

  if (navigator.getBattery) {
    navigator.getBattery()
      .then(function (battery) {
        var level  = Math.round(battery.level * 100) + '%';
        var status = battery.charging ? ' (Mengisi daya)' : ' (Tidak mengisi daya)';
        el.textContent = level + status;
      })
      .catch(function () {
        el.textContent = 'Tidak Didukung';
      });
  } else {
    el.textContent = 'Tidak Didukung';
  }
}
