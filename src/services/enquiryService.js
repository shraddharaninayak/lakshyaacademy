const ACADEMY_WHATSAPP_NUMBER = '917887878001';
const STORAGE_KEY = 'lakshya_enquiries';

export function saveLeadRecord(record) {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    existing.unshift({
      timestamp: new Date().toISOString(),
      ...record
    });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
  } catch (err) {
    console.warn('LocalStorage not available for saving lead:', err);
  }
}

export function validateLeadInput({ name, phone }) {
  const cleanName = (name || '').trim();
  if (!cleanName || cleanName.length < 2) {
    return { ok: false, field: 'name', error: 'Please provide your valid full name.' };
  }
  const cleanPhone = (phone || '').trim().replace(/\s+/g, '');
  const phoneDigits = cleanPhone.replace(/[^0-9]/g, '');
  if (phoneDigits.length < 10) {
    return { ok: false, field: 'phone', error: 'Please enter a valid 10-digit WhatsApp/mobile number.' };
  }
  return { ok: true, cleanName, cleanPhone, phoneDigits };
}

export function submitWhatsAppEnquiry({
  name,
  phone,
  course = 'General Civil Services Enquiry',
  status = '',
  timeSlot = '',
  materialType = '',
  city = 'Nashik',
  userMessage = ''
}) {
  const v = validateLeadInput({ name, phone });
  if (!v.ok) return v;

  saveLeadRecord({
    id: 'lead_' + Date.now(),
    name: v.cleanName,
    phone: v.phoneDigits,
    course,
    status,
    city,
    userMessage
  });

  let message = `*NEW ADMISSION & COURSE ENQUIRY*\n`;
  message += `------------------------------------\n`;
  message += `👤 *Student Name:* ${v.cleanName}\n`;
  message += `📞 *Phone Number:* ${v.cleanPhone}\n`;
  message += `📚 *Target Program:* ${course}\n`;
  if (status) message += `🎓 *Academic Status:* ${status}\n`;
  if (materialType) message += `📖 *Requested Material:* ${materialType}\n`;
  if (timeSlot) message += `⏰ *Campus Visit Time:* ${timeSlot}\n`;
  if (city && city !== 'Nashik') message += `📍 *City / District:* ${city}\n`;
  if (userMessage) message += `💬 *Query / Notes:* ${userMessage}\n`;
  message += `------------------------------------\n`;
  message += `_Sent via The Lakshya Career Academy Official Portal_`;

  const whatsappUrl = `https://api.whatsapp.com/send?phone=${ACADEMY_WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  return {
    ok: true,
    whatsappUrl,
    successMessage: 'Inquiry recorded! Opening WhatsApp conversation with Academic Admissions.'
  };
}

export function resolveMaterialPdfUrl(materialType = '') {
  if (materialType.includes('Magazine')) {
    return '/assets/magazine/Lakshya%20IAS_October%20-2026_Monthly%20Current%20Affairs%20Magazine%20(English-org).pdf';
  }
  if (materialType.includes('Test Series')) {
    return '/assets/docs/test-series-prelims-omr.pdf';
  }
  return '/assets/docs/class-notes-polity-governance.pdf';
}

export function submitMaterialRequest({ name, phone, course = '', materialType = '' }) {
  const cleanName = (name || '').trim();
  if (!cleanName || cleanName.length < 2) {
    return { ok: false, field: 'name', error: 'Please enter your full name.' };
  }
  const phoneDigits = (phone || '').replace(/[^0-9]/g, '');
  if (phoneDigits.length < 10) {
    return { ok: false, field: 'phone', error: 'Please enter a valid 10-digit mobile number.' };
  }

  saveLeadRecord({
    id: 'mat_' + Date.now(),
    name: cleanName,
    phone: phoneDigits,
    course,
    materialType
  });

  const targetDoc = resolveMaterialPdfUrl(materialType);
  window.open(targetDoc, '_blank', 'noopener,noreferrer');
  return { ok: true, targetDoc };
}
