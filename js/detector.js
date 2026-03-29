/**
 * detector.js
 * -----------
 * Modul deteksi metadata perangkat (client-side).
 * Menggunakan navigator.userAgent & properti screen.
 */

'use strict';

/**
 * Deteksi sistem operasi dari User-Agent string.
 * @returns {string} Nama OS yang terdeteksi.
 */
function detectOS() {
  var ua = navigator.userAgent || '';

  if (/Windows/.test(ua))          return 'Windows (' + (/(Windows NT 10|Windows 11)/.test(ua) ? '10/11' : 'Versi Lain') + ')';
  if (/Android/.test(ua))          return 'Android';
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
  if (/Mac OS X/.test(ua))         return 'macOS';
  if (/Linux/.test(ua))            return 'Linux';
  if (/CrOS/.test(ua))             return 'Chrome OS';

  return navigator.platform || 'Tidak Diketahui';
}

/**
 * Deteksi jenis browser dari User-Agent string.
 * Urutan pengecekan penting — browser yang lebih spesifik dicek lebih dulu.
 * @returns {string} Nama browser yang terdeteksi.
 */
function detectBrowser() {
  var ua = navigator.userAgent || '';

  if (/Edg\//.test(ua))          return 'Microsoft Edge';
  if (/OPR\/|Opera\//.test(ua))  return 'Opera';
  if (/Brave/.test(ua))          return 'Brave';
  if (/Vivaldi/.test(ua))        return 'Vivaldi';
  if (/SamsungBrowser/.test(ua)) return 'Samsung Internet';
  if (/Firefox\//.test(ua))      return 'Mozilla Firefox';
  if (/Chrome\//.test(ua))       return 'Google Chrome';
  if (/Safari\//.test(ua))       return 'Apple Safari';

  return 'Tidak Diketahui';
}

/**
 * Ambil resolusi layar perangkat.
 * @returns {string} Resolusi dalam format "W × H piksel".
 */
function getResolution() {
  return screen.width + ' \u00d7 ' + screen.height + ' piksel';
}

/**
 * Ambil bahasa utama browser.
 * @returns {string} Kode bahasa (contoh: "id", "en-US").
 */
function getLanguage() {
  return navigator.language || navigator.userLanguage || 'Tidak Diketahui';
}
