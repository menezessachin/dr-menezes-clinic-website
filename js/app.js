/**
 * Dr. Wilson Pathology Lab — Minimal MVP Interactions
 * - Syncs Call, WhatsApp, Google Maps links, and timings from js/data.js
 * - Displays live Mumbai (IST) Open / Closed status derived dynamically from js/data.js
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

  function formatTime12Hour(hour24, minute) {
    const suffix = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 % 12 || 12;
    const minStr = String(minute || 0).padStart(2, '0');
    return `${hour12}:${minStr} ${suffix}`;
  }

  function syncClinicData() {
    const whatsappHref =
      `https://wa.me/${DATA.whatsappNumber}?text=` +
      encodeURIComponent(DATA.whatsappBookingMessage);

    const openTimeText = formatTime12Hour(DATA.hours.openHour, DATA.hours.openMinute);
    const closeTimeText = formatTime12Hour(DATA.hours.closeHour, DATA.hours.closeMinute);
    const timeRangeText = `${openTimeText} – ${closeTimeText}`;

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

    document.querySelectorAll('[data-maps-link]').forEach((el) => {
      el.setAttribute('href', DATA.mapsUrl);
    });

    document.querySelectorAll('[data-hours-days]').forEach((el) => {
      el.textContent = DATA.hours.daysLabel;
    });

    document.querySelectorAll('[data-hours-time]').forEach((el) => {
      el.textContent = timeRangeText;
    });

    document.querySelectorAll('[data-sunday-label]').forEach((el) => {
      el.textContent = DATA.hours.sundayLabel;
    });

    document.querySelectorAll('[data-sunday-status]').forEach((el) => {
      el.textContent = DATA.hours.sundayStatus;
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

  function updateLabStatus() {
    const badge = document.getElementById('live-status-badge');
    if (!badge) return;

    const { day, hour, minute } = getMumbaiTime();
    const currentMinutes = hour * 60 + minute;
    const openMinutes = DATA.hours.openHour * 60 + (DATA.hours.openMinute || 0);
    const closeMinutes = DATA.hours.closeHour * 60 + (DATA.hours.closeMinute || 0);
    const isClosedDay = DATA.hours.closedDays.includes(day);
    const isOpen = !isClosedDay && currentMinutes >= openMinutes && currentMinutes < closeMinutes;

    const openTimeText = formatTime12Hour(DATA.hours.openHour, DATA.hours.openMinute);
    const closeTimeText = formatTime12Hour(DATA.hours.closeHour, DATA.hours.closeMinute);

    badge.classList.toggle('is-open', isOpen);
    badge.classList.toggle('is-closed', !isOpen);

    if (isOpen) {
      badge.textContent = `Open Now · Closes at ${closeTimeText}`;
    } else if (isClosedDay) {
      badge.textContent = `Closed Today (Sunday) · Opens Monday at ${openTimeText}`;
    } else if (currentMinutes < openMinutes) {
      badge.textContent = `Closed Now · Opens Today at ${openTimeText}`;
    } else {
      const nextDay = day === 6 ? 'Monday' : 'Tomorrow';
      badge.textContent = `Closed Now · Opens ${nextDay} at ${openTimeText}`;
    }
  }

  function initCopyAddress() {
    const btn = document.getElementById('copy-address-btn');
    if (!btn) return;

    btn.addEventListener('click', async () => {
      const fullText = `${DATA.name}, ${DATA.fullAddress}`;
      try {
        await navigator.clipboard.writeText(fullText);
        showToast('Lab address copied');
      } catch (_err) {
        showToast(DATA.fullAddress);
      }
    });
  }

  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const toggle = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  function init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    syncClinicData();
    updateLabStatus();
    setInterval(updateLabStatus, 60000);
    initCopyAddress();
    initHeaderScroll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
