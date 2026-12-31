/**
 * Central DNS Creative company configuration.
 * Replace the sample phone, WhatsApp, email, and address with your live business details
 * before publishing your signed Android APK.
 */
export const COMPANY = {
  name: 'DNS Creative',
  slogan: 'Building the Digital Future.',
  appId: 'et.dnscreative.app',
  country: 'Ethiopia',
  city: 'Addis Ababa',
  district: 'Bole Sub-City, Addis Ababa, Ethiopia',
  phoneDisplay: '+251 911 000 000',
  phoneHref: 'tel:+251911000000',
  whatsappNumber: '251911000000',
  email: 'dawama1235@gmail.com',
  emailHref: 'mailto:dawama1235@gmail.com',
  primaryAdminEmail: 'dawama1235@gmail.com',
  workingHours: 'Mon – Sat · 08:30 – 18:00 EAT',
} as const;

export const MEDIA_ASSETS = {
  heroStudio: '/src/assets/images/hero_dns_studio_1798694725691.jpg',
  website: '/src/assets/images/service_web_dev_1798694726367.jpg',
  mobile: '/src/assets/images/service_mobile_dev_1798694726074.jpg',
  design: '/src/assets/images/service_brand_design_1798694728987.jpg',
  ai: '/src/assets/images/service_ai_automation_1798694728381.jpg',
} as const;

/** Validation limits synchronized verbatim with firebase-blueprint.json and firestore.rules */
export const LIMITS = {
  idPattern: /^[a-zA-Z0-9_-]+$/,
  phonePattern: /^[+0-9\s\-()]{6,30}$/,
  fullNameMin: 2,
  fullNameMax: 100,
  emailMin: 5,
  emailMax: 150,
  phoneMin: 6,
  phoneMax: 30,
  companyMax: 100,
  budgetMax: 60,
  descriptionMin: 10,
  descriptionMax: 2000,
  adminNoteMax: 500,
  titleMin: 3,
  titleMax: 120,
  dueDateMax: 30,
  summaryMax: 1500,
  latestUpdateMax: 500,
  milestoneMax: 80,
  messageMin: 2,
  messageMax: 1000,
} as const;
