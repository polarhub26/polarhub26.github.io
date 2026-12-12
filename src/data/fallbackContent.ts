import type { SiteContent } from "../types";

// [GUIDE: FALLBACK-CONTENT]
// The site displays this information before Google Sheets is connected or when
// the connection is temporarily unavailable. Keep it accurate and non-private.
export const fallbackContent: SiteContent = {
  settings: {
    businessName: "Polar Hub Creations n Solutions",
    shortName: "Polar Hub",
    tagline: "Your Device. Our Expertise. Practical Solutions.",
    heroDescription:
      "Android phone repairs, diagnostics, software support and practical technology solutions in Soshanguve and surrounding areas.",
    location: "Soshanguve, Pretoria, South Africa",
    phoneDisplay: "078 353 8140",
    phoneDial: "+27783538140",
    whatsappNumber: "27783538140",
    email: "polarhubcreations@gmail.com",
    businessHours: "Monday–Friday 08:00–17:00 · Saturday 08:00–13:00",
    copyrightYear: "2026",
    facebookUrl: "",
    instagramUrl: "",
    tiktokUrl: "",
  },
  services: [
    { id: "diagnostics", title: "Diagnostics & Troubleshooting", description: "Identify hardware and software faults before repair options are confirmed.", icon: "search", published: true, sortOrder: 1 },
    { id: "software", title: "Software Issues & Phone Setup", description: "Android software troubleshooting, setup, updates and configuration.", icon: "software", published: true, sortOrder: 2 },
    { id: "screen", title: "Screen Replacement", description: "Screen assessment and replacement options for supported Android models.", icon: "smartphone", published: true, sortOrder: 3 },
    { id: "battery", title: "Battery Replacement", description: "Battery health checks and replacement for supported devices.", icon: "battery", published: true, sortOrder: 4 },
    { id: "charging", title: "Charging Port Repairs", description: "Charging fault checks, port repairs and connection troubleshooting.", icon: "charging", published: true, sortOrder: 5 },
    { id: "water", title: "Water Damage Assessment", description: "Initial inspection and advice after liquid exposure. Further repair depends on diagnosis.", icon: "droplet", published: true, sortOrder: 6 },
    { id: "audio", title: "Speaker & Microphone Repairs", description: "Troubleshooting for call audio, loudspeaker and microphone faults.", icon: "volume", published: true, sortOrder: 7 },
    { id: "camera", title: "Camera Repairs", description: "Camera fault assessment and supported camera repairs.", icon: "camera", published: true, sortOrder: 8 },
    { id: "hardware", title: "Other Hardware Repairs", description: "Buttons, flex cables and other Android hardware faults assessed case by case.", icon: "cpu", published: true, sortOrder: 9 },
  ],
  stats: [
    { id: "android", value: "Android", label: "Phone Repair Focus", icon: "smartphone", published: true, sortOrder: 1 },
    { id: "diagnostics", value: "Clear", label: "Fault Assessment", icon: "search", published: true, sortOrder: 2 },
    { id: "quotes", value: "Direct", label: "WhatsApp Enquiries", icon: "messages", published: true, sortOrder: 3 },
    { id: "support", value: "More", label: "Tech Services Available", icon: "wrench", published: true, sortOrder: 4 },
  ],
  catalogues: [
    { id: "screen-repairs", title: "Screen Replacement", description: "Screen assessment and replacement options for supported Android devices.", icon: "smartphone", whatsappMessage: "Hello Polar Hub, I need help with an Android phone screen replacement.", published: true, sortOrder: 1 },
    { id: "battery-repairs", title: "Battery Replacement", description: "Battery health checks and replacement options.", icon: "battery", whatsappMessage: "Hello Polar Hub, I need help with an Android phone battery.", published: true, sortOrder: 2 },
    { id: "charging-repairs", title: "Charging Port Repair", description: "Charging port and cable connection troubleshooting.", icon: "charging", whatsappMessage: "Hello Polar Hub, I need help with my phone charging port.", published: true, sortOrder: 3 },
    { id: "software-setup", title: "Software & Setup", description: "Android software issues, setup and configuration.", icon: "software", whatsappMessage: "Hello Polar Hub, I need help with Android software or setup.", published: true, sortOrder: 4 },
    { id: "water-assessment", title: "Water Damage Assessment", description: "Initial assessment after liquid exposure.", icon: "droplet", whatsappMessage: "Hello Polar Hub, my phone has been exposed to liquid.", published: true, sortOrder: 5 },
    { id: "other-repairs", title: "Other Phone Repairs", description: "Camera, audio, buttons and other hardware faults.", icon: "wrench", whatsappMessage: "Hello Polar Hub, I need help with another phone fault.", published: true, sortOrder: 6 },
  ],
  process: [
    { id: "book", step: 1, title: "Contact", description: "Send your phone brand, model and fault details.", icon: "messages", published: true, sortOrder: 1 },
    { id: "diagnosis", step: 2, title: "Assessment", description: "We inspect the symptoms and explain possible causes.", icon: "search", published: true, sortOrder: 2 },
    { id: "quote", step: 3, title: "Quotation", description: "You receive the repair options and estimated cost.", icon: "check", published: true, sortOrder: 3 },
    { id: "repair", step: 4, title: "Repair", description: "Approved repair work is carried out.", icon: "wrench", published: true, sortOrder: 4 },
    { id: "collection", step: 5, title: "Testing & Return", description: "The device is checked and returned with care advice.", icon: "package", published: true, sortOrder: 5 },
  ],
  brands: ["Samsung", "Hisense", "Huawei", "Xiaomi", "Oppo", "Tecno", "Itel", "Nokia"].map((name, index) => ({
    id: name.toLowerCase(), name, published: true, sortOrder: index + 1,
  })),
  faqs: [
    { id: "repair-types", question: "What Android phone problems can you assess?", answer: "We assess screen damage, battery problems, charging faults, software issues, water exposure, camera faults, speaker and microphone problems, and other hardware issues. Repair availability depends on the exact model and diagnosis.", published: true, sortOrder: 1 },
    { id: "models", question: "Which phone brands do you work with?", answer: "We focus on Android devices. Send the brand and exact model so we can confirm whether the required repair is supported.", published: true, sortOrder: 2 },
    { id: "screen", question: "Can you replace a broken screen?", answer: "Screen replacement depends on the phone model, screen availability and the condition of the device. We confirm the options after checking the model.", published: true, sortOrder: 3 },
    { id: "battery", question: "Can you replace a phone battery?", answer: "Battery faults are assessed first. Replacement depends on the device model and availability of a suitable part.", published: true, sortOrder: 4 },
    { id: "water", question: "What should I do if my phone gets wet?", answer: "Switch it off if safe to do so, do not charge it, and arrange an assessment. Liquid damage can worsen when power is applied.", published: true, sortOrder: 5 },
    { id: "time", question: "How long does a repair take?", answer: "Timing depends on the fault, device model and parts availability. We provide an estimate after assessment.", published: true, sortOrder: 6 },
    { id: "quote", question: "How do I request a quotation?", answer: "Send your phone brand, model, fault description and clear photos through the website form or WhatsApp.", published: true, sortOrder: 7 },
  ],
  gallery: [
    { id: "diagnostics", title: "Android Phone Diagnostics", description: "Device assessment and fault troubleshooting.", published: true, sortOrder: 1 },
    { id: "screen", title: "Screen & Hardware Repairs", description: "Phone repair work and hardware checks.", published: true, sortOrder: 2 },
    { id: "software", title: "Software Setup", description: "Android setup, updates and software support.", published: true, sortOrder: 3 },
  ],
};
