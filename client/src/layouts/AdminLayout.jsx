import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const menuItems = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/home-settings', label: 'Homepage Settings' },
  { to: '/admin/programs', label: 'Programs' },
  { to: '/admin/blogs', label: 'Blogs' },
  { to: '/admin/events', label: 'Events' },
  { to: '/admin/gallery', label: 'Gallery' },
  { to: '/admin/faculty', label: 'Faculty' },
  { to: '/admin/testimonials', label: 'Testimonials' },
  { to: '/admin/notices', label: 'Notices' },
  { to: '/admin/inquiries', label: 'Inquiries' },
  { to: '/admin/admissions', label: 'Admissions' }
];

function AdminLayout() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="hidden w-72 flex-shrink-0 bg-ink px-5 py-6 text-slate-200 lg:block">
        <Link to="/admin/dashboard" className="block font-heading text-2xl font-bold text-white">
          Bluehill CMS
        </Link>
        <p className="mt-1 text-xs text-slate-400">Admin Control Panel</p>

        <nav className="mt-8 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-primary text-white' : 'text-slate-200 hover:bg-slate-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="border-b bg-white px-4 py-4 shadow-sm sm:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 lg:hidden"
                onClick={() => setMobileOpen((state) => !state)}
              >
                Menu
              </button>
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Administrator</p>
                <p className="font-semibold text-ink">{user?.name}</p>
              </div>
            </div>
            <button type="button" className="btn-outline" onClick={logout}>
              Logout
            </button>
          </div>
        </header>

        {mobileOpen ? (
          <nav className="border-b bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-wrap gap-2">
              {menuItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-xs font-semibold ${
                      isActive ? 'bg-primary text-white' : 'bg-slate-100 text-slate-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        ) : null}

        <main className="flex-1 px-4 py-6 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
