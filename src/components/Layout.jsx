import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Menu, X, Plus, ArrowUpRight } from 'lucide-react';
export function Logo() {
  return (
    <Link className="logo" to="/">
      <span className="logo-icon">
        <Search size={23} />
      </span>
      <span>
        FindMy<span>Campus</span>
        <small>المفقودات والموجودات</small>
      </span>
    </Link>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap nav">
        <Logo />
        <button
          className="mobile-toggle icon-button"
          aria-label="فتح القائمة"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'} onClick={() => setOpen(false)}>
          {[
            ['/', 'الرئيسية'],
            ['/browse', 'تصفح المفقودات'],
            ['/my-reports', 'بلاغاتي'],
            // Abdullah Aljadani (2342239): link to the gender statistics page
            ['/statistics', 'الإحصائيات'],
            ['/about', 'المساعدة']
          ].map(([path, label]) => (
            <NavLink end={path === '/'} key={path} to={path}>
              {label}
            </NavLink>
          ))}
          <Link className="button primary" to="/report">
            <Plus size={17} /> إضافة بلاغ
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div>
          <Logo />
          <p>معًا لاستعادة المفقودات داخل الجامعة.</p>
        </div>
        <div>
          <strong>استكشف</strong>
          <Link to="/browse">تصفح المفقودات</Link>
          <Link to="/report">إضافة بلاغ</Link>
          {/* Abdullah Aljadani (2342239): link to the gender statistics page */}
          <Link to="/statistics">الإحصائيات</Link>
        </div>
        <div>
          <strong>الدعم</strong>
          <Link to="/about">
            مركز المساعدة <ArrowUpRight size={13} />
          </Link>
          <Link to="/my-reports">بلاغاتي</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">© 2026 FindMyCampus · مشروع جامعي تجريبي</div>
    </footer>
  );
}
