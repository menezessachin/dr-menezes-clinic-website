/**
 * Dr. Wilson Pathology Lab — Single Configuration File
 * Edit timings, phone/WhatsApp number, or address here; js/app.js syncs all text, links, and live status automatically.
 */

window.CLINIC_DATA = {
  name: 'Dr. Wilson Pathology Lab',
  doctorName: 'Dr. Wilson Menezes',
  qualification: 'M.D. (Pathology), Topiwala National Medical College (TNMC), Mumbai (1985)',
  experienceSummary: 'Over 35 years of practice in Mahim, Mumbai',

  // Contact numbers (update once confirmed — all Call & WhatsApp buttons pull from here)
  phoneDisplay: '+91 80803 65359',
  phoneHref: '+918080365359',
  whatsappNumber: '918080365359', // Country code + 10-digit number (digits only)
  whatsappBookingMessage:
    'Hello, I would like to book an appointment at Dr. Wilson Pathology Lab.',

  // Confirmed lab address
  addressLines: [
    'Shop No. C 1, Garden Colony,',
    'Soonawala Agiary Marg, Behind Canossa High School,',
    'Mahim West, Mumbai, Maharashtra 400016',
  ],
  fullAddress:
    'Shop No. C 1, Garden Colony, Soonawala Agiary Marg, Behind Canossa High School, Mahim West, Mumbai, Maharashtra 400016, India',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+No.+C+1,+Garden+Colony,+Soonawala+Agiary+Marg,+Behind+Canossa+High+School,+Mahim+West,+Mumbai,+Maharashtra+400016,+India',

  // Opening hours (IST) — supports half-hour times via openMinute / closeMinute
  hours: {
    daysLabel: 'Monday – Saturday',
    sundayLabel: 'Sunday',
    sundayStatus: 'Closed',
    openHour: 8,
    openMinute: 0,
    closeHour: 19,
    closeMinute: 0,
    closedDays: [0], // 0 = Sunday
  },
};
