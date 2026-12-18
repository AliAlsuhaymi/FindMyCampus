export const categories = [
  'إلكترونيات',
  'إكسسوارات',
  'كتب وأدوات مكتبية',
  'حقائب',
  'مفاتيح وبطاقات',
  'ملابس',
  'أخرى'
];
// Each building lists its floors as [floor name, room prefix]. A floor without a prefix
// has no classrooms (e.g. the central library), so only the floor itself can be chosen.
const roomFloors = [
  ['الدور الأرضي', 'L0'],
  ['الدور الأول', 'H1'],
  ['الدور الثاني', 'H2']
];
export const buildings = {
  'كلية الحاسبات وتقنية المعلومات': roomFloors,
  'كلية الهندسة': roomFloors,
  'كلية العلوم': roomFloors,
  'المكتبة المركزية': [['الدور الأرضي'], ['الدور الأول'], ['الدور الثاني']],
  'مركز الطلاب': [],
  'الصالة الرياضية': [],
  'مقهى الجامعة': [],
  'مواقف السيارات': [],
  'مبنى الإدارة': []
};
export const locations = Object.keys(buildings);
export const floorsOf = building => (buildings[building] || []).map(([name]) => name);
export const ROOMS_PER_FLOOR = 20;
export function spotsOf(building, floor) {
  const prefix = (buildings[building] || []).find(([name]) => name === floor)?.[1];
  if (!prefix) return [];
  return [
    'الممرات',
    'المصلى',
    ...Array.from({ length: ROOMS_PER_FLOOR }, (_, n) => `${prefix}-${n + 1}`)
  ];
}
const isRoom = spot => /^[A-Z]\d-\d+$/.test(spot || '');
export const spotLabel = spot => (isRoom(spot) ? 'قاعة ' + spot : spot || '');
// Floor and spot only, e.g. "الدور الأرضي · قاعة L0-5".
export const innerPlace = item => [item.floor, spotLabel(item.spot)].filter(Boolean).join(' · ');
export const placeLabel = item => [item.location, innerPlace(item)].filter(Boolean).join(' · ');
export const localUser = 'campus-demo-user';
// ===== Anas Ibrahim Azib (2339571): map location helpers =====
// Where the map opens before a pin is placed (King Abdulaziz University, Jeddah).
export const CAMPUS_CENTER = { lat: 21.4934, lng: 39.2485 };
export const isCoords = c =>
  !!c &&
  Number.isFinite(c.lat) &&
  Number.isFinite(c.lng) &&
  Math.abs(c.lat) <= 90 &&
  Math.abs(c.lng) <= 180;
// A plain Google Maps link: no API key, and it opens the Maps app on phones.
export const googleMapsUrl = c =>
  'https://www.google.com/maps/search/?api=1&query=' + c.lat + ',' + c.lng;
// ===== end of Anas Ibrahim Azib (2339571) =====
export const asset = path => import.meta.env.BASE_URL + path;
export const statusOf = item => (item.status === 'Returned' ? 'Returned' : item.type);
export function statistics(items) {
  return {
    total: items.length,
    lost: items.filter(i => statusOf(i) === 'Lost').length,
    found: items.filter(i => statusOf(i) === 'Found').length,
    returned: items.filter(i => statusOf(i) === 'Returned').length
  };
}
// ===== Abdullah Aljadani (2342239): gender of the reporter and the gender statistics report =====
export const genderLabel = gender => ({ male: 'ذكر', female: 'أنثى' })[gender] || 'غير محدد';
// Who lost an item: the reporter of a lost report, or the person who received a returned
// item (the receiver is its owner). A lost report keeps its reporter's gender even after it
// is returned. Found items still waiting for their owner are unknown.
export const loserGender = item => (item.type === 'Lost' ? item.gender : item.returnedTo?.gender);
// The gender statistics use lost reports only (still lost or later returned), counted by
// the reporter's gender. Found items handed back to their owners are not lost reports.
export function genderStatistics(items) {
  const losses = items.filter(i => i.type === 'Lost');
  const known = losses.filter(i => ['male', 'female'].includes(i.gender));
  const count = (list, gender) => list.filter(i => i.gender === gender).length;
  const male = count(known, 'male'),
    female = count(known, 'female');
  const pct = n => (known.length ? Math.round((n / known.length) * 100) : 0);
  const split = list => ({ male: count(list, 'male'), female: count(list, 'female') });
  const byCategory = {};
  for (const i of known) (byCategory[i.category] ??= []).push(i);
  return {
    losses: losses.length,
    known: known.length,
    unknown: losses.length - known.length,
    male,
    female,
    malePct: pct(male),
    femalePct: known.length ? 100 - pct(male) : 0,
    stillLost: split(known.filter(i => statusOf(i) === 'Lost')),
    returned: split(known.filter(i => statusOf(i) === 'Returned')),
    byCategory: Object.entries(byCategory)
      .map(([category, list]) => ({ category, ...split(list), total: list.length }))
      .sort((a, b) => b.total - a.total)
  };
}
// ===== end of Abdullah Aljadani (2342239) =====
export function filterItems(items, f) {
  return items
    .filter(
      i =>
        (!f.q || [i.title, i.description, i.floor, i.spot].join(' ').toLowerCase().includes(f.q.toLowerCase())) &&
        (!f.status || statusOf(i) === f.status) &&
        (!f.category || i.category === f.category) &&
        (!f.location || i.location === f.location) &&
        (!f.date || i.date >= f.date)
    )
    .sort((a, b) =>
      f.sort === 'oldest'
        ? a.createdAt.localeCompare(b.createdAt)
        : b.createdAt.localeCompare(a.createdAt)
    );
}

export const statusLabel = status =>
  ({ Lost: 'مفقود', Found: 'موجود', Returned: 'مسترد' })[status] || status;
