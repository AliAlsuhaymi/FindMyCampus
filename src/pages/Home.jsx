import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Plus, ShieldCheck, MapPin, HandHeart } from 'lucide-react';
import { motion } from 'framer-motion';
import { ItemGrid } from '../components/ItemCard';
// Ali Alsuhaimi (2338607): CategoryStats replaces the old Stats bar on the home page.
import { SearchBar, CategoryStats } from '../components/UI';
import { asset } from '../utils/items';
export default function Home({ items }) {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();
  const recent = items
    .filter(i => i.status !== 'Returned')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <span className="hero-tag">
              <span /> مجتمع جامعي متعاون
            </span>
            <h1>
              فقدت شيئًا؟
              <br />
              دعنا <em>نعثر عليه.</em>
            </h1>
            <p>استعد أغراضك المفقودة، وأبلغ عما وجدته، وساهم في بناء مجتمع جامعي أكثر تعاونًا.</p>
            <SearchBar
              value={q}
              onChange={setQ}
              category={category}
              onCategoryChange={setCategory}
              onSubmit={() => {
                const params = new URLSearchParams();
                if (q.trim()) params.set('q', q.trim());
                if (category) params.set('category', category);
                const query = params.toString();
                navigate('/browse' + (query ? '?' + query : ''));
              }}
            />
            <div className="actions">
              <Link className="button primary" to="/report?type=Lost">
                <Search size={18} /> الإبلاغ عن مفقود
              </Link>
              <Link className="button outline" to="/report?type=Found">
                <Plus size={19} /> الإبلاغ عن موجود
              </Link>
            </div>
            <div className="trust">
              <ShieldCheck size={17} /> صُمم لخدمة المجتمع الجامعي
            </div>
          </motion.div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="art-grid" />
            <span className="art-label">
              <span /> مفقودات الحرم الجامعي
            </span>
            <div className="art-image">
              <img src={asset('images/bag.jpg')} alt="صورة حقيبة ظهر رمادية مفقودة" />
            </div>
            <div className="floating-card">
              <span className="found-symbol">
                <HandHeart />
              </span>
              <div>
                <strong>كل غرض يعود لصاحبه.</strong>
                <small>كل بلاغ يصنع فرقًا.</small>
              </div>
            </div>
            <div className="art-pin">
              <MapPin /> جميع مرافق الجامعة
            </div>
          </motion.div>
        </div>
      </section>
      <div className="wrap">
        {/* Ali Alsuhaimi (2338607): total reports, then the number of reports in each category */}
        <CategoryStats items={items} />
      </div>
      <section className="wrap section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">آخر البلاغات</span>
            <h2>أحدث البلاغات</h2>
            <p>هل تعرف هذا الغرض؟ ساعد في إعادته لصاحبه.</p>
          </div>
          <Link className="text-link" to="/browse">
            عرض جميع البلاغات <ArrowRight size={18} />
          </Link>
        </div>
        <ItemGrid items={recent} />
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">أخبار سعيدة</span>
            <h2>أغراض تمت استعادتها</h2>
          </div>
          <Link to="/browse?status=Returned" className="text-link">
            عرض الكل <ArrowRight size={18} />
          </Link>
        </div>
        <ItemGrid items={items.filter(i => i.status === 'Returned').slice(0, 4)} />
      </section>
      <section className="steps-section">
        <div className="wrap section">
          <span className="eyebrow">خطوات بسيطة</span>
          <h2>كيف تعمل المنصة؟</h2>
          <div className="steps">
            {[
              [Plus, 'إضافة بلاغ', 'أضف صورة وموقعًا ووصفًا.'],
              [Search, 'اكتشف المطابقات', 'تصفح البلاغات أو استعرض الاقتراحات الذكية.'],
              [HandHeart, 'استعد غرضك', 'تواصل مع المبلّغ ورتب استلام الغرض بأمان.']
            ].map(([Icon, title, desc], i) => (
              <article key={title}>
                <span className="step-icon">
                  <Icon />
                </span>
                <small>الخطوة 0{i + 1}</small>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="cta">
          <div>
            <h2>وجدت غرضًا مفقودًا؟</h2>
            <p>بلاغ بسيط قد يسعد شخصًا آخر.</p>
          </div>
          <Link className="button white" to="/report?type=Found">
            إضافة بلاغ <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
