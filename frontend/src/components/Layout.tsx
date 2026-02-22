import { NavLink, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LayoutDashboard, Users, CalendarCheck, Zap } from 'lucide-react';

const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/employees', label: 'Employees', icon: Users },
    { to: '/attendance', label: 'Attendance', icon: CalendarCheck },
];

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col relative">
            <div className="mesh-bg">
                <div className="mesh-orb-1" />
                <div className="mesh-orb-2" />
            </div>
            <div className="dot-grid" />

            {/* Header */}
            <header
                className="sticky top-0 z-50"
                style={{
                    background: 'rgba(9, 9, 11, 0.8)',
                    backdropFilter: 'blur(20px) saturate(1.3)',
                    WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
                    borderBottom: '1px solid var(--border-subtle)',
                }}
            >
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>
                    <div className="flex items-center justify-between" style={{ height: '56px' }}>
                        <div className="flex items-center gap-2.5">
                            <div
                                className="flex items-center justify-center"
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '9px',
                                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    boxShadow: '0 2px 10px -2px rgba(99,102,241,0.4)',
                                }}
                            >
                                <Zap size={15} color="#fff" strokeWidth={2.5} />
                            </div>
                            <span style={{ fontSize: '15px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                                <span style={{ color: '#fafafa' }}>HRMS</span>
                                <span className="gradient-text">Lite</span>
                            </span>
                        </div>

                        <nav className="flex items-center gap-0.5">
                            {navItems.map(({ to, label, icon: Icon }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? 'active' : ''}`
                                    }
                                >
                                    <Icon size={15} strokeWidth={2} />
                                    {label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main */}
            <main
                className="flex-1 relative z-10"
                style={{ maxWidth: '1100px', margin: '0 auto', width: '100%', padding: '2rem 1.5rem' }}
            >
                <Outlet />
            </main>

            {/* Footer */}
            <footer
                className="relative z-10 text-center"
                style={{ borderTop: '1px solid var(--border-subtle)', padding: '1rem 0' }}
            >
                <p style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-faint)' }}>
                    Built with <span style={{ color: '#818cf8' }}>FastAPI</span> & <span style={{ color: '#22d3ee' }}>React</span>
                    {' '}&middot; HRMS Lite &copy; {new Date().getFullYear()}
                </p>
            </footer>

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3500,
                    style: {
                        background: '#18181b',
                        color: '#fafafa',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontWeight: 500,
                        fontFamily: "'Inter', sans-serif",
                        boxShadow: '0 8px 32px -8px rgba(0,0,0,0.6)',
                        padding: '10px 14px',
                    },
                    success: { iconTheme: { primary: '#34d399', secondary: '#fff' } },
                    error: { iconTheme: { primary: '#fb7185', secondary: '#fff' } },
                }}
            />
        </div>
    );
}
