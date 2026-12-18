import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CalendarDays, ArrowUpRight, PackageSearch, ImageOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { asset, statusOf, statusLabel, placeLabel } from '../utils/items';
export function ItemImage({ item }) {
  const src = item.image.startsWith('data:') ? item.image : asset(item.image);
  const [failed, setFailed] = useState(null);
  // A missing photo shows a neutral placeholder, never another item's picture.
  if (failed === src)
    return (
      <div className="image-missing" role="img" aria-label={item.title}>
        <ImageOff size={34} />
        <span>لا توجد صورة</span>
      </div>
    );
  return <img src={src} alt={item.title} onError={() => setFailed(src)} />;
}
export function StatusBadge({ item }) {
  const status = statusOf(item);
  return (
    <span className={'status ' + status.toLowerCase()}>
      <i />
      {statusLabel(status)}
    </span>
  );
}
export function ItemCard({ item, index = 0 }) {
  return (
    <motion.article
      className="item-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.035 }}
    >
      <Link to={'/item/' + item.id} className="item-picture">
        <ItemImage item={item} />
        <StatusBadge item={item} />
      </Link>
      <div className="item-body">
        <small className="eyebrow">{item.category}</small>
        <h3>{item.title}</h3>
        <p>
          <MapPin size={15} />
          {placeLabel(item)}
        </p>
        <p>
          <CalendarDays size={15} />
          {item.date}
        </p>
        <Link className="card-link" to={'/item/' + item.id}>
          عرض التفاصيل <ArrowUpRight size={17} />
        </Link>
      </div>
    </motion.article>
  );
}
export function ItemGrid({ items }) {
  return items.length ? (
    <div className="item-grid">
      {items.map((i, n) => (
        <ItemCard key={i.id} item={i} index={n} />
      ))}
    </div>
  ) : (
    <EmptyState />
  );
}
export function EmptyState({ message = 'لم يتم العثور على نتائج مطابقة.' }) {
  return (
    <div className="empty">
      <PackageSearch size={40} />
      <h3>{message}</h3>
      <p>جرّب بحثًا آخر أو أضف بلاغًا.</p>
    </div>
  );
}
