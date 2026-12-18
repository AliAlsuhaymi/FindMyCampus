// Abdullah Aljadani (2342239): gender statistics report page (/statistics).
// Shows who loses more items, males or females, from the lost reports and their reporter's gender.
import { Link } from 'react-router-dom';
import { BarChart3, Info, Lightbulb } from 'lucide-react';
import { genderStatistics } from '../utils/items';
import { today } from '../utils/validation';

function GenderCard({ className, label, count, pct }) {
  return (
    <article className={'gender-card ' + className}>
      <span>{label}</span>
      <strong>{pct}%</strong>
      <small>{count} بلاغ فقد</small>
    </article>
  );
}

function finding(s) {
  if (!s.known) return 'لا توجد بيانات كافية بعد لمعرفة من يفقد أكثر.';
  if (s.male === s.female) return 'نسبة الفقد متساوية بين الذكور والإناث.';
  const [more, less, diff] =
    s.male > s.female
      ? ['الذكور', 'الإناث', s.malePct - s.femalePct]
      : ['الإناث', 'الذكور', s.femalePct - s.malePct];
  return `${more} يفقدون أغراضهم أكثر من ${less} بفارق ${diff} نقطة مئوية.`;
}

export default function Statistics({ items }) {
  const s = genderStatistics(items);
  const topMale = [...s.byCategory].sort((a, b) => b.male - a.male)[0];
  const topFemale = [...s.byCategory].sort((a, b) => b.female - a.female)[0];
  return (
    <section className="wrap section narrow stats-report">
      <span className="eyebrow">تقرير إحصائي</span>
      <h1>من يفقد أكثر: الذكور أم الإناث؟</h1>
      <p className="muted">
        يُحسب التقرير من بلاغات الفقد المسجّلة في المنصة حسب جنس صاحب البلاغ، سواء ما زال الغرض
        مفقودًا أو تمت استعادته. تاريخ التقرير: {today()}.
      </p>

      <div className="finding">
        <Lightbulb size={22} />
        <strong>{finding(s)}</strong>
      </div>

      <div className="gender-cards">
        <GenderCard className="male" label="الذكور" count={s.male} pct={s.malePct} />
        <GenderCard className="female" label="الإناث" count={s.female} pct={s.femalePct} />
      </div>

      {s.known > 0 && (
        <div
          className="gender-bar"
          role="img"
          aria-label={`الذكور ${s.malePct}% والإناث ${s.femalePct}%`}
        >
          <span className="male" style={{ width: s.malePct + '%' }}>
            ذكور {s.malePct}%
          </span>
          <span className="female" style={{ width: s.femalePct + '%' }}>
            إناث {s.femalePct}%
          </span>
        </div>
      )}

      <h2>
        <BarChart3 size={22} /> التوزيع حسب التصنيف
      </h2>
      {s.byCategory.length ? (
        <div className="table-scroll">
          <table className="gender-table">
            <thead>
              <tr>
                <th>التصنيف</th>
                <th>ذكور</th>
                <th>إناث</th>
                <th>المجموع</th>
              </tr>
            </thead>
            <tbody>
              {s.byCategory.map(c => (
                <tr key={c.category}>
                  <td>{c.category}</td>
                  <td>{c.male}</td>
                  <td>{c.female}</td>
                  <td>{c.total}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>الإجمالي</td>
                <td>{s.male}</td>
                <td>{s.female}</td>
                <td>{s.known}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <p className="muted">لا توجد بلاغات فقد مسجّل فيها الجنس بعد.</p>
      )}

      <h2>
        <Info size={22} /> تفاصيل وملاحظات
      </h2>
      <ul className="report-notes">
        <li>
          عدد بلاغات الفقد: <b>{s.losses}</b>، منها <b>{s.known}</b> معروف فيها جنس صاحب البلاغ.
        </li>
        <li>
          ما زال مفقودًا: <b>{s.stillLost.male}</b> للذكور و<b>{s.stillLost.female}</b> للإناث.
        </li>
        <li>
          بلاغات فقد تمت استعادتها: <b>{s.returned.male}</b> للذكور و<b>{s.returned.female}</b> للإناث.
        </li>
        {s.unknown > 0 && (
          <li>
            <b>{s.unknown}</b> حالة بدون تحديد الجنس ولم تُحتسب في النسب.
          </li>
        )}
        {topMale?.male > 0 && (
          <li>
            أكثر ما يفقده الذكور: <b>{topMale.category}</b> ({topMale.male}).
          </li>
        )}
        {topFemale?.female > 0 && (
          <li>
            أكثر ما تفقده الإناث: <b>{topFemale.category}</b> ({topFemale.female}).
          </li>
        )}
        <li>
          الأرقام محسوبة مباشرة من بلاغات الفقد وتتحدث تلقائيًا عند{' '}
          <Link to="/report">إضافة بلاغ فقد</Link> أو تحديد استعادته من{' '}
          <Link to="/my-reports">بلاغاتي</Link>.
        </li>
      </ul>
    </section>
  );
}
