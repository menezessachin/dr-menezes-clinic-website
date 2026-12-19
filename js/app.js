/**
 * Dr. Wilson Pathology Lab — Minimal MVP Interactions
 * - Syncs all Call and WhatsApp booking links from js/data.js
 * - Displays live Mumbai (IST) Open / Closed status in the Opening Hours section
 * - Handles Copy Address feedback
 */

(function () {
  'use strict';

  const DATA = window.CLINIC_DATA;
  if (!DATA) return;

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function syncContactLinks() {
    const whatsappHref =
      `https://wa.me/${DATA.whatsappNumber}?text=` +
      encodeURIComponent(DATA.whatsappBookingMessage);

    document.querySelectorAll('[data-call-link]').forEach((el) => {
      el.setAttribute('href', `tel:${DATA.phoneHref}`);
    });

    document.querySelectorAll('[data-phone-text]').forEach((el) => {
      el.textContent = DATA.phoneDisplay;
    });

    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.setAttribute('href', whatsappHref);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }

  function getMumbaiTime() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });

    const weekdayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = weekdayIndex[map.weekday] ?? now.getDay();
    const hour = Number(map.hour) % 24;
    const minute = Number(map.minute) || 0;
    return { day, hour, minute };
  }

  function updateClinicStatus() {
    const badge = document.getElementById('live-status-badge');
    if (!badge) return;

    const { day, hour, minute } = getMumbaiTime();
    const currentMinutes = hour * 60 + minute;
    const openMinutes = DATA.hours.openHour * 60;
    const closeMinutes = DATA.hours.closeHour * 60;
    const isClosedDay = DATA.hours.closedDays.includes(day);
    const isOpen = !isClosedDay && currentMinutes >= openMinutes && currentMinutes < closeMinutes;

    badge.classList.toggle('is-open', isOpen);
    badge.classList.toggle('is-closed', !isOpen);

    if (isOpen) {
      badge.textContent = 'Open Now · Closes at 7:00 PM';
    } else if (isClosedDay) {
      badge.textContent = 'Closed Today (Sunday) · Opens Monday at 8:00 AM';
    } else if (currentMinutes < openMinutes) {
      badge.textContent = 'Closed Now · Opens Today at 8:00 AM';
    } else {
      const nextDay = day === 6 ? 'Monday' : 'Tomorrow';
      badge.textContent = `Closed Now · Opens ${nextDay} at 8:00 AM`;
    }
  }

  function initCopyAddress() {
    const btn = document.getElementById('copy-address-btn');
    if (!btn) return;

    btn.addEventListener('click', async () => {
      const fullText = `${DATA.name}, ${DATA.fullAddress}`;
      try {
        await navigator.clipboard.writeText(fullText);
        showToast('Clinic address copied');
      } catch (_err) {
        showToast(DATA.fullAddress);
      }
    });
  }

  function init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    syncContactLinks();
    updateClinicStatus();
    setInterval(updateClinicStatus, 60000);
    initCopyAddress();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
