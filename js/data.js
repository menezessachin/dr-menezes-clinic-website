/**
 * Dr. Wilson Pathology Lab — Single Clinic Configuration File
 * Edit timings, phone/WhatsApp number, or address here and all buttons/links update automatically.
 */

window.CLINIC_DATA = {
  name: 'Dr. Wilson Pathology Lab',
  doctorName: 'Dr. Wilson Reginald Menezes',
  qualification: 'M.D. (Pathology), Topiwala National Medical College (TNMC), Mumbai (1985)',
  experienceSummary: 'Over 35 years of pathology practice in Mahim, Mumbai',

  // Contact numbers (update once confirmed — all Call & WhatsApp buttons pull from here)
  phoneDisplay: '+91 80803 65359',
  phoneHref: '+918080365359',
  whatsappNumber: '918080365359', // Country code + 10-digit number (digits only)
  whatsappBookingMessage:
    'Hello, I would like to book an appointment at Dr. Wilson Pathology Lab.',

  // Confirmed clinic address
  addressLines: [
    'C/1, Garden Colony,',
    'Sukhawale Waghre Road,',
    'Mahim, Mumbai 400016',
  ],
  fullAddress: 'C/1, Garden Colony, Sukhawale Waghre Road, Mahim, Mumbai 400016',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=C%2F1,+Garden+Colony,+Sukhawale+Waghre+Road,+Mahim,+Mumbai+400016',

  // Clinic opening hours (IST)
  hours: {
    daysLabel: 'Monday – Saturday',
    timeRange: '8:00 AM – 7:00 PM',
    sundayLabel: 'Sunday',
    sundayStatus: 'Closed',
    openHour: 8,
    closeHour: 19,
    closedDays: [0], // 0 = Sunday
  },
};
