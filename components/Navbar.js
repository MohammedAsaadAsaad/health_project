"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Sun, Moon, User } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isLight, setIsLight] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') setIsLight(true);

    const checkAdmin = () => {
      setIsAdmin(localStorage.getItem('adminAuth') === 'true');
    };
    checkAdmin();

    window.addEventListener('authChange', checkAdmin);
    return () => window.removeEventListener('authChange', checkAdmin);
  }, []);

  useEffect(() => {
    if (isLight) {
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
  }, [isLight]);

  const links = [
    { name: 'الرئيسية', path: '/' },
    { name: 'عن المؤتمر', path: '/about' },
    { name: 'البرنامج العلمي', path: '/program' },
    { name: 'المشاركة', path: '/participation' },
    { name: 'المعرض', path: '/media' },
    { name: 'Lif (كواليس)', path: '/lif' },
  ];

  if (isAdmin) {
    links.push({ name: 'لوحة التحكم', path: '/dashboard' });
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          صمود واستدامة
        </div>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.path}>
              <Link href={link.path} className={pathname === link.path ? 'active' : ''}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={() => setIsLight(!isLight)} 
            style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}
            title={isLight ? "تفعيل الوضع الليلي" : "تفعيل الوضع النهاري"}
          >
            {isLight ? <Moon size={24} /> : <Sun size={24} />}
          </button>
          
          {isAdmin ? (
            <button 
              onClick={() => setShowModal(true)}
              className="btn-outline" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
            >
              <User size={20} /> المدير
            </button>
          ) : (
            <Link href="/registration" className="btn-primary">
              التسجيل بالمؤتمر
            </Link>
          )}
        </div>
      </nav>

      {/* Admin Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-panel text-center animate-fade-in" style={{ width: '300px' }}>
            <h3 className="mb-2">معلومات الحساب</h3>
            <p className="mb-3" style={{ color: 'var(--text-muted)' }}>مرحباً بك، تم تسجيل الدخول بصلاحية: <strong>مدير النظام (Admin)</strong></p>
            <button className="btn-primary" onClick={() => setShowModal(false)} style={{ width: '100%' }}>إغلاق</button>
          </div>
        </div>
      )}
    </>
  );
}
