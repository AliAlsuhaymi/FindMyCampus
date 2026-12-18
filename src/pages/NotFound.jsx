import { Link } from 'react-router-dom';
import { PackageSearch } from 'lucide-react';
export default function NotFound() {
  return (
    <section className="wrap section empty">
      <PackageSearch size={70} />
      <h1>404 — الصفحة غير موجودة</h1>
      <p>حتى الصفحات قد تضيع أحيانًا.</p>
      <Link className="button primary" to="/">
        العودة للرئيسية
      </Link>
    </section>
  );
}
