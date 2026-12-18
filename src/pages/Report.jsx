import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { UploadCloud, ArrowLeft, Check } from 'lucide-react';
import {
  categories,
  locations,
  floorsOf,
  spotsOf,
  spotLabel,
  localUser,
  asset,
  genderLabel // Abdullah Aljadani (2342239)
} from '../utils/items';
import { validate, readImage, today } from '../utils/validation';
// Anas Ibrahim Azib (2339571): map location picker for found reports
import { MapField } from '../components/Map';
export default function Report({ items, save, notify }) {
  const { id } = useParams();
  const [params] = useSearchParams();
  const original = items.find(i => i.id === id && i.userId === localUser);
  const navigate = useNavigate();
  const [form, setForm] = useState(
    original || {
      title: '',
      type: params.get('type') === 'Found' ? 'Found' : 'Lost',
      category: '',
      description: '',
      location: '',
      floor: '',
      spot: '',
      date: today(),
      reporterName: '',
      gender: '', // Abdullah Aljadani (2342239): reporter gender (lost reports)
      contact: '',
      image: ''
    }
  );
  const [errors, setErrors] = useState({}),
    [uploading, setUploading] = useState(false);
  const change = (key, value) => {
    // A new building invalidates its floor and room; a new floor invalidates the room.
    const reset = key === 'location' ? { floor: '', spot: '' } : key === 'floor' ? { spot: '' } : {};
    setForm(f => ({ ...f, [key]: value, ...reset }));
    setErrors(e => ({ ...e, [key]: '' }));
  };
  async function upload(e) {
    setUploading(true);
    try {
      change('image', await readImage(e.target.files[0]));
    } catch (error) {
      setErrors(v => ({ ...v, image: error.message }));
    } finally {
      setUploading(false);
    }
  }
  function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const { gender, coords, ...rest } = form;
    const item = {
      ...rest,
      // Abdullah Aljadani (2342239): the reporter's gender is only recorded for lost items
      // (it feeds the statistics).
      ...(form.type === 'Lost' && { gender }),
      // Anas Ibrahim Azib (2339571): the map location belongs to found reports only.
      ...(form.type === 'Found' && coords ? { coords } : {}),
      id: original?.id || crypto.randomUUID(),
      userId: localUser,
      status: original?.status === 'Returned' ? 'Returned' : form.type,
      createdAt: original?.createdAt || new Date().toISOString()
    };
    if (save(original ? items.map(i => (i.id === id ? item : i)) : [item, ...items])) {
      notify(original ? 'تم تحديث البلاغ.' : 'تم إرسال البلاغ بنجاح.');
      navigate('/item/' + item.id);
    }
  }
  if (id && !original)
    return (
      <section className="wrap section">
        <h1>البلاغ غير متاح</h1>
        <Link to="/my-reports">العودة إلى بلاغاتي</Link>
      </section>
    );
  const floors = floorsOf(form.location);
  const spots = spotsOf(form.location, form.floor);
  const field = (key, label, options, { optional, display = v => v } = {}) => (
    <label>
      {label}
      {optional && <small className="muted"> (اختياري)</small>}
      {options ? (
        <select value={form[key] || ''} onChange={e => change(key, e.target.value)}>
          <option value="">{optional ? 'غير محدد' : 'اختر ' + label}</option>
          {options.map(v => (
            <option key={v} value={v}>
              {display(v)}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={key === 'date' ? 'date' : 'text'}
          max={key === 'date' ? today() : undefined}
          value={form[key]}
          onChange={e => change(key, e.target.value)}
        />
      )}
      <span className="error">{errors[key]}</span>
    </label>
  );
  return (
    <section className="wrap section narrow">
      <Link className="text-link" to="/browse">
        <ArrowLeft size={17} /> تصفح المفقودات
      </Link>
      <h1>{original ? 'تعديل البلاغ' : 'إضافة بلاغ'}</h1>
      <p className="muted">بعض التفاصيل تساعد في إعادة الأغراض إلى أصحابها.</p>
      <form className="form-panel" onSubmit={submit} noValidate>
        <h2>١. معلومات الغرض</h2>
        <div className="type-select">
          {['Lost', 'Found'].map(t => (
            <button
              type="button"
              key={t}
              className={form.type === t ? 'selected' : ''}
              onClick={() => change('type', t)}
            >
              {form.type === t && <Check size={18} />} {t === 'Lost' ? 'فقدت غرضًا' : 'عثرت على غرض'}
            </button>
          ))}
        </div>
        <div className="form-grid">
          {field('title', 'اسم الغرض')}
          {field('category', 'التصنيف', categories)}
          {field('location', 'الموقع الجامعي', locations)}
          {field('date', 'تاريخ الفقد أو العثور')}
          {floors.length > 0 && field('floor', 'الدور', floors, { optional: true })}
          {spots.length > 0 &&
            field('spot', 'القاعة أو المكان', spots, { optional: true, display: spotLabel })}
        </div>
        {/* Anas Ibrahim Azib (2339571): pin the place on a map, above the description
            (found reports only) */}
        {form.type === 'Found' && (
          <MapField
            value={form.coords}
            onChange={coords => change('coords', coords)}
            error={errors.coords}
          />
        )}
        <label>
          الوصف
          <textarea
            rows="4"
            value={form.description}
            onChange={e => change('description', e.target.value)}
            placeholder="اللون، العلامة التجارية، تفاصيل مميزة..."
          />
          <span className="error">{errors.description}</span>
        </label>
        <h2>٢. صورة الغرض</h2>
        <label className="upload">
          {form.image ? (
            <img
              src={form.image.startsWith('data:') ? form.image : asset(form.image)}
              alt="معاينة الصورة"
            />
          ) : (
            <UploadCloud size={35} />
          )}
          <strong>{uploading ? 'جارٍ تجهيز الصورة...' : 'اختر صورة'}</strong>
          <small>JPG أو PNG أو WebP · حتى ٥ ميجابايت</small>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />
        </label>
        <span className="error">{errors.image}</span>
        <h2>٣. معلومات التواصل</h2>
        <div className="form-grid">
          {field('reporterName', 'اسمك')}
          {/* Abdullah Aljadani (2342239): a lost item's reporter must choose male or female */}
          {form.type === 'Lost' &&
            field('gender', 'الجنس', ['male', 'female'], { display: genderLabel })}
          {field('contact', 'البريد الإلكتروني أو رقم الهاتف')}
        </div>
        <p className="muted">تظهر معلومات التواصل لمتصفحي البلاغات في هذه النسخة المحلية.</p>
        <div className="actions">
          <button className="button primary" disabled={uploading}>
            {original ? 'حفظ التعديلات' : 'إرسال البلاغ'}
          </button>
          <Link className="button outline" to={original ? '/my-reports' : '/browse'}>
            إلغاء
          </Link>
        </div>
      </form>
    </section>
  );
}
