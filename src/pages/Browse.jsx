import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { ItemGrid } from '../components/ItemCard';
import { SearchBar } from '../components/UI';
import { locations, filterItems, statusLabel } from '../utils/items';
const defaults = { q: '', status: '', category: '', location: '', date: '', sort: 'newest' };
export default function Browse({ items }) {
  const [params] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...defaults,
    ...Object.fromEntries([...params].filter(([k]) => k in defaults))
  }));
  const change = (key, value) => setFilters(f => ({ ...f, [key]: value }));
  const results = filterItems(items, filters);
  return (
    <section className="wrap section">
      <span className="eyebrow">استكشف دليل المفقودات</span>
      <h1>تصفح المفقودات</h1>
      <p className="muted">ابحث في البلاغات الجامعية واستعد أغراضك.</p>
      <SearchBar
        value={filters.q}
        onChange={v => change('q', v)}
        category={filters.category}
        onCategoryChange={v => change('category', v)}
      />
      <div className="browse-layout">
        <aside className="filter-panel">
          <h3>
            <SlidersHorizontal size={18} /> خيارات التصفية
          </h3>
          {[
            ['status', 'الحالة', ['Lost', 'Found', 'Returned']],
            ['location', 'الموقع الجامعي', locations]
          ].map(([key, label, values]) => (
            <label key={key}>
              {label}
              <select value={filters[key]} onChange={e => change(key, e.target.value)}>
                <option value="">الكل</option>
                {values.map(v => (
                  <option key={v} value={v}>
                    {statusLabel(v)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <label>
            البلاغات منذ تاريخ
            <input
              type="date"
              value={filters.date}
              onChange={e => change('date', e.target.value)}
            />
          </label>
          <button className="button outline clear-filters" onClick={() => setFilters(defaults)}>
            مسح التصفية
          </button>
        </aside>
        <div>
          <div className="results-header">
            <strong>{results.length} نتيجة</strong>
            <label>
              الترتيب حسب{' '}
              <select value={filters.sort} onChange={e => change('sort', e.target.value)}>
                <option value="newest">الأحدث أولًا</option>
                <option value="oldest">الأقدم أولًا</option>
              </select>
            </label>
          </div>
          <ItemGrid items={results} />
        </div>
      </div>
    </section>
  );
}
