import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, CheckCircle2, UserCheck } from 'lucide-react';
import { statistics, localUser, placeLabel, genderLabel } from '../utils/items';
import { today, validateReturn, normalizeSaudiMobile } from '../utils/validation';
import { Stats, Modal } from '../components/UI';
import { ItemImage, StatusBadge, EmptyState } from '../components/ItemCard';
function ReturnedToInfo({ info }) {
  return (
    <p className="returned-to">
      <UserCheck size={15} />
      استلمه: <strong>{info.name}</strong>
      {/* Abdullah Aljadani (2342239): receiver gender */}
      {info.gender && <> ({genderLabel(info.gender)})</>} ·{' '}
      <a href={'tel:' + info.phone} dir="ltr">
        {info.phone}
      </a>{' '}
      · {info.date}
    </p>
  );
}
function ReturnForm({ item, onSubmit, onCancel }) {
  const saved = item.returnedTo;
  const [form, setForm] = useState({
    name: saved?.name || '',
    gender: saved?.gender || '', // Abdullah Aljadani (2342239): receiver gender
    phone: saved?.phone?.replace(/^\+966/, '') || '',
    date: saved?.date || today()
  });
  const [errors, setErrors] = useState({});
  const change = (key, value) => {
    setForm(f => ({ ...f, [key]: value }));
    setErrors(e => ({ ...e, [key]: '' }));
  };
  function submit(e) {
    e.preventDefault();
    const found = validateReturn(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSubmit({
      name: form.name.trim(),
      gender: form.gender, // Abdullah Aljadani (2342239)
      phone: normalizeSaudiMobile(form.phone),
      date: form.date
    });
  }
  return (
    <form className="return-form" onSubmit={submit} noValidate>
      <p>
        سجّل بيانات الشخص الذي استلم <strong>{item.title}</strong> ليسهل تتبع الغرض لاحقًا. تظهر
        هذه البيانات لك فقط.
      </p>
      <label>
        اسم المستلم
        <input
          value={form.name}
          onChange={e => change('name', e.target.value)}
          placeholder="الاسم الكامل"
          autoComplete="off"
        />
        <span className="error">{errors.name}</span>
      </label>
      {/* Abdullah Aljadani (2342239): the receiver chooses male or female */}
      <fieldset className="gender-field">
        <legend>جنس المستلم</legend>
        <div className="gender-options">
          {[
            ['male', 'ذكر'],
            ['female', 'أنثى']
          ].map(([value, label]) => (
            <label key={value} className={form.gender === value ? 'selected' : ''}>
              <input
                type="radio"
                name="gender"
                value={value}
                checked={form.gender === value}
                onChange={() => change('gender', value)}
              />
              {label}
            </label>
          ))}
        </div>
        <span className="error">{errors.gender}</span>
      </fieldset>
      <label>
        رقم جوال المستلم
        <span className="phone-input" dir="ltr">
          <span className="phone-prefix">+966</span>
          <input
            type="tel"
            inputMode="numeric"
            value={form.phone}
            onChange={e => change('phone', e.target.value)}
            placeholder="5XXXXXXXX"
            maxLength={14}
          />
        </span>
        <span className="error">{errors.phone}</span>
      </label>
      <label>
        تاريخ الاستلام
        <input
          type="date"
          max={today()}
          value={form.date}
          onChange={e => change('date', e.target.value)}
        />
        <span className="error">{errors.date}</span>
      </label>
      <div className="actions">
        <button className="button primary" type="submit">
          تأكيد
        </button>
        <button className="button outline" type="button" onClick={onCancel}>
          إلغاء
        </button>
      </div>
    </form>
  );
}
export default function MyReports({ items, save, notify }) {
  const own = items.filter(i => i.userId === localUser);
  const [pending, setPending] = useState(null);
  function remove() {
    if (save(items.filter(i => i.id !== pending.item.id))) {
      notify('تم حذف البلاغ.');
      setPending(null);
    }
  }
  function markReturned(returnedTo) {
    const wasReturned = pending.item.status === 'Returned';
    const next = items.map(i =>
      i.id === pending.item.id ? { ...i, status: 'Returned', returnedTo } : i
    );
    if (save(next)) {
      notify(wasReturned ? 'تم تحديث بيانات المستلم.' : 'تم تحديث الحالة إلى مسترد.');
      setPending(null);
    }
  }
  return (
    <section className="wrap section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">نشاطك</span>
          <h1>بلاغاتي</h1>
          <p className="muted">أدر بلاغاتك على هذا الجهاز.</p>
        </div>
        <Link to="/report" className="button primary">
          <Plus size={18} /> بلاغ جديد
        </Link>
      </div>
      <Stats stats={statistics(own)} />
      <h2 className="dashboard-title">سجل البلاغات</h2>
      {own.length ? (
        <div className="report-list">
          {own.map(i => (
            <article key={i.id}>
              <div className="report-thumb">
                <ItemImage item={i} />
              </div>
              <div className="report-title">
                <Link to={'/item/' + i.id}>
                  <h3>{i.title}</h3>
                </Link>
                <p>
                  {placeLabel(i)} · {i.date}
                </p>
                <StatusBadge item={i} />
                {i.returnedTo && <ReturnedToInfo info={i.returnedTo} />}
              </div>
              <div className="actions">
                <Link className="button outline small" to={'/edit/' + i.id}>
                  <Pencil size={15} /> تعديل
                </Link>
                <button
                  className="button outline small"
                  onClick={() => setPending({ item: i, action: 'return' })}
                >
                  {i.status !== 'Returned' ? (
                    <>
                      <CheckCircle2 size={15} /> تمت الاستعادة
                    </>
                  ) : (
                    <>
                      <UserCheck size={15} /> {i.returnedTo ? 'بيانات المستلم' : 'إضافة المستلم'}
                    </>
                  )}
                </button>
                <button
                  className="button danger small"
                  onClick={() => setPending({ item: i, action: 'delete' })}
                >
                  <Trash2 size={15} /> حذف
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState message="لا توجد لديك بلاغات حتى الآن." />
      )}
      {pending?.action === 'delete' && (
        <Modal title="حذف البلاغ؟" onClose={() => setPending(null)}>
          <p>
            حذف نهائي: <strong>{pending.item.title}</strong>?
          </p>
          <div className="actions">
            <button className="button danger" onClick={remove}>
              تأكيد
            </button>
            <button className="button outline" onClick={() => setPending(null)}>
              إلغاء
            </button>
          </div>
        </Modal>
      )}
      {pending?.action === 'return' && (
        <Modal
          title={pending.item.status === 'Returned' ? 'بيانات المستلم' : 'تأكيد استعادة الغرض'}
          onClose={() => setPending(null)}
        >
          <ReturnForm
            item={pending.item}
            onSubmit={markReturned}
            onCancel={() => setPending(null)}
          />
        </Modal>
      )}
    </section>
  );
}
