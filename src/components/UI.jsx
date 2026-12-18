import { useEffect, useRef } from 'react';
import { Search, X, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { categories } from '../utils/items';
export function SearchBar({ value, onChange, onSubmit, category, onCategoryChange }) {
  return (
    <form
      className="search-bar"
      onSubmit={e => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <Search size={21} />
      <input
        aria-label="البحث عن المفقودات"
        placeholder="ابحث عن سماعات، مفاتيح، حقيبة..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {onCategoryChange && (
        <select
          className="search-category"
          aria-label="التصنيف"
          value={category}
          onChange={e => onCategoryChange(e.target.value)}
        >
          <option value="">كل التصنيفات</option>
          {categories.map(c => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      )}
      <button className="button primary" type="submit">
        بحث
      </button>
    </form>
  );
}
export function Stats({ stats }) {
  return (
    <div className="stats">
      {[
        ['total', 'إجمالي البلاغات'],
        ['lost', 'المفقودات'],
        ['found', 'الموجودات'],
        ['returned', 'المستردات']
      ].map(([key, title], i) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <strong>{stats[key]}</strong>
          <span>{title}</span>
        </motion.div>
      ))}
    </div>
  );
}
// Ali Alsuhaimi (2338607): the home statistics bar shows the total and then a
// count for each category (instead of total / lost / found / returned).
export function CategoryStats({ items }) {
  const counts = categories.map(category => ({
    title: category,
    count: items.filter(item => item.category === category).length
  }));
  const entries = [{ title: 'إجمالي البلاغات', count: items.length }, ...counts];
  return (
    <div className="stats category-stats">
      {entries.map(({ title, count }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <strong>{count}</strong>
          <span>{title}</span>
        </motion.div>
      ))}
    </div>
  );
}
// ===== end of Ali Alsuhaimi (2338607) =====
// Anas Ibrahim Azib (2339571): optional className so the map popups can be wider.
export function Modal({ title, children, onClose, className }) {
  const ref = useRef();
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
      onClick={e => {
        if (e.target === ref.current) onClose();
      }}
    >
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="modal-top">
          <h2>{title}</h2>
          <button aria-label="إغلاق" className="icon-button" onClick={onClose}>
            <X />
          </button>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}
export function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [message, onClose]);
  return (
    message && (
      <motion.div
        className="toast"
        role="status"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <CheckCircle2 />
        {message}
        <button className="icon-button" aria-label="إخفاء" onClick={onClose}>
          <X size={18} />
        </button>
      </motion.div>
    )
  );
}
export function Skeleton() {
  return (
    <div className="wrap skeletons" aria-label="جارٍ تحميل البلاغات">
      {[1, 2, 3, 4].map(n => (
        <div key={n} className="skeleton" />
      ))}
    </div>
  );
}
