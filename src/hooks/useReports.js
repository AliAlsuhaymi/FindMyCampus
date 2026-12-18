import { useState, useEffect } from 'react';
// Abdullah Aljadani (2342239): new storage key so the demo reports reload with their genders.
const KEY = 'findmycampus-reports-ar-v5';
// Earlier versions stored demo reports whose images no longer exist; drop them.
const OLD_KEYS = ['findmycampus-reports-ar-v1', 'findmycampus-reports-ar-v2'];
// Abdullah Aljadani (2342239): v3 and v4 hold the same reports but older demo data
// (without genders). Keep the user's own reports from the newest of them and refresh the demo ones.
const PREVIOUS_KEYS = ['findmycampus-reports-ar-v4', 'findmycampus-reports-ar-v3'];
function previousOwnReports() {
  for (const key of PREVIOUS_KEYS) {
    try {
      const old = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(old)) return old.filter(i => i?.id && !String(i.id).startsWith('demo-'));
    } catch {
      // unreadable: try the next one
    }
  }
  return [];
}
// Load once from storage; fetch demonstration data only on first visit.
export function useReports() {
  const [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [warning, setWarning] = useState('');
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        OLD_KEYS.forEach(k => localStorage.removeItem(k));
        const saved = localStorage.getItem(KEY);
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (
            !Array.isArray(parsed) ||
            parsed.some(i => !i.id || !i.title || !i.createdAt || typeof i.image !== 'string')
          )
            throw Error('Invalid saved reports');
          if (active) {
            setItems(parsed);
            setLoading(false);
          }
          return;
        }
      } catch {
        if (active)
          setWarning('تعذرت قراءة البيانات المحفوظة. ستبدأ القائمة فارغة ويستبدلها الحفظ التالي.');
        if (active) setLoading(false);
        return;
      }
      try {
        const response = await fetch(import.meta.env.BASE_URL + 'data/items.json');
        if (!response.ok) throw Error();
        // Abdullah Aljadani (2342239): carry the user's own reports over from the old key.
        const data = [...previousOwnReports(), ...(await response.json())];
        if (active) {
          setItems(data);
          try {
            localStorage.setItem(KEY, JSON.stringify(data));
            PREVIOUS_KEYS.forEach(k => localStorage.removeItem(k));
          } catch {
            setWarning('التخزين غير متاح، قد لا تحفظ التغييرات.');
          }
        }
      } catch {
        if (active) setWarning('تعذر تحميل البيانات التجريبية، يمكنك إضافة بلاغ.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);
  function save(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setItems(next);
      return true;
    } catch {
      setWarning('لم يتم الحفظ: مساحة المتصفح ممتلئة أو غير متاحة. جرّب صورة أصغر.');
      return false;
    }
  }
  return { items, loading, warning, save };
}
