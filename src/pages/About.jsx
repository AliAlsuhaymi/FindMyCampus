import { Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, Search } from 'lucide-react';
const faqs = [
  ['كيف أضيف بلاغًا؟', 'افتح صفحة إضافة بلاغ واختر نوع البلاغ وأدخل التفاصيل والصورة ثم أرسله.'],
  [
    'أين تحفظ البلاغات؟',
    'تحفظ البلاغات محليًا في المتصفح باستخدام LocalStorage، وليست قاعدة بيانات جامعية مشتركة.'
  ],
  [
    'كيف تعمل المطابقة؟',
    'تُقارن البلاغات المتعاكسة حسب التصنيف والموقع والكلمات وتقارب التاريخ. النتيجة اقتراح وليست إثباتًا.'
  ],
  [
    'كيف أستعيد غرضي بأمان؟',
    'تحقق من التفاصيل المميزة بشكل خاص والتقِ في مكان عام أو مكتب المفقودات.'
  ],
  ['هل يمكن تعديل البلاغ أو حذفه؟', 'نعم، افتح بلاغاتي لتعديل البلاغ أو حذفه أو تحديده كمسترد.']
];
export default function About() {
  return (
    <section className="wrap section narrow">
      <span className="eyebrow">نحن هنا لمساعدتك</span>
      <h1>عن المنصة والمساعدة</h1>
      <p className="muted">تساعد منصة FindMyCampus في إعادة الأغراض المفقودة إلى أصحابها.</p>
      <div className="steps">
        {[
          [Search, 'اعثر بسرعة', 'ابحث في بلاغات الحرم الجامعي.'],
          [HeartHandshake, 'ساعد الآخرين', 'أبلغ عن الأغراض التي تعثر عليها.'],
          [ShieldCheck, 'حافظ على سلامتك', 'تحقق من الملكية والتقِ في مكان عام.']
        ].map(([Icon, title, desc]) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
      <h2>الأسئلة الشائعة</h2>
      <div className="faq">
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <div className="form-panel">
        <h2>تحتاج إلى مساعدة إضافية؟</h2>
        <p>للمفقودات الفعلية، تواصل مع شؤون الطلاب أو أمن الجامعة. بيانات التواصل هنا تجريبية.</p>
        <Link to="/report" className="button primary">
          إضافة بلاغ
        </Link>
      </div>
    </section>
  );
}
