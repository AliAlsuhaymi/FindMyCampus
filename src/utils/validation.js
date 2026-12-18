import { isCoords } from './items.js'; // Anas Ibrahim Azib (2339571)
export const today = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0')
  ].join('-');
};
export function validate(item) {
  const errors = {};
  for (const field of [
    'title',
    'type',
    'category',
    'description',
    'location',
    'date',
    'reporterName',
    'contact',
    'image'
  ])
    if (!String(item[field] || '').trim()) errors[field] = 'هذا الحقل مطلوب.';
  // Abdullah Aljadani (2342239): a lost report must say whether the reporter is male or female.
  if (item.type === 'Lost' && !['male', 'female'].includes(item.gender))
    errors.gender = 'اختر الجنس.';
  if (item.date && (!Number.isFinite(Date.parse(item.date)) || item.date > today()))
    errors.date = 'اختر تاريخًا صحيحًا لا يتجاوز اليوم.';
  if (item.contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$|^\+?[0-9 ()-]{7,20}$/.test(item.contact))
    errors.contact = 'أدخل بريدًا إلكترونيًا أو رقم هاتف صحيحًا.';
  // Anas Ibrahim Azib (2339571): a map location, when given, must be a valid point.
  if (item.coords && !isCoords(item.coords)) errors.coords = 'حدد موقعًا صحيحًا على الخريطة.';
  return errors;
}
// Accepts 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX or 009665XXXXXXXX (Arabic digits too)
// and returns the number as +9665XXXXXXXX, or null when it is not a Saudi mobile number.
export function normalizeSaudiMobile(value) {
  let digits = String(value || '')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[\s()-]/g, '')
    .replace(/^(\+|00)/, '');
  if (digits.startsWith('966')) digits = digits.slice(3);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return /^5\d{8}$/.test(digits) ? '+966' + digits : null;
}
// Abdullah Aljadani (2342239): the receiver's gender is required too.
export function validateReturn({ name, gender, phone, date }) {
  const errors = {};
  if (!String(name || '').trim()) errors.name = 'اكتب اسم الشخص الذي استلم الغرض.';
  if (!['male', 'female'].includes(gender)) errors.gender = 'اختر جنس المستلم.';
  if (!String(phone || '').trim()) errors.phone = 'هذا الحقل مطلوب.';
  else if (!normalizeSaudiMobile(phone))
    errors.phone = 'أدخل رقم جوال سعودي صحيح يبدأ بـ 5 (مثل 5XXXXXXXX).';
  if (!date || !Number.isFinite(Date.parse(date)) || date > today())
    errors.date = 'اختر تاريخًا صحيحًا لا يتجاوز اليوم.';
  return errors;
}
export function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
      return reject(Error('اختر صورة بصيغة JPG أو PNG أو WebP.'));
    if (file.size > 5 * 1024 * 1024) return reject(Error('يجب ألا يتجاوز حجم الصورة ٥ ميجابايت.'));
    const reader = new FileReader();
    reader.onerror = () => reject(Error('تعذرت قراءة الصورة.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(Error('الصورة غير صالحة.'));
      image.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 900 / Math.max(image.width, image.height));
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.76));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
