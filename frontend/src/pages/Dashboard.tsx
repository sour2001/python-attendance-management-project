import { Link } from 'react-router-dom';
import {
    Users, CalendarCheck, TrendingUp, Briefcase,
    UserPlus, ClipboardCheck, ArrowRight
} from 'lucide-react';
import { useEmployees } from '../hooks/useEmployees';
import Spinner from '../components/Spinner';

const avatarGradients = ['avatar-a', 'avatar-b', 'avatar-c', 'avatar-d', 'avatar-e', 'avatar-f'];
function getAvatarClass(name: string) {
    return avatarGradients[name.charCodeAt(0) % avatarGradients.length];
}

export default function Dashboard() {
    const { data: employees, isLoading, error } = useEmployees();

    if (isLoading) return <Spinner />;

    const totalEmployees = employees?.length ?? 0;
    const departments = [...new Set(employees?.map((e) => e.department) ?? [])];

    return (
        <div>
            {/* Welcome Banner */}
            <div className="welcome-banner animate-in" style={{ marginBottom: '1.5rem' }}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="status-pill" style={{ marginBottom: '0.75rem' }}>
                            <div className="pulse-dot" />
                            System Online
                        </div>
                        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.35rem', lineHeight: 1.2 }}>
                            Welcome to <span className="gradient-text">HRMS Lite</span>
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '380px', lineHeight: 1.6 }}>
                            Real-time overview of your workforce. Manage employees and track attendance.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2" style={{ minWidth: '160px' }}>
                        <Link to="/employees" className="quick-action">
                            <UserPlus size={14} style={{ color: '#818cf8' }} />
                            Add Employee
                            <ArrowRight size={12} style={{ color: 'var(--text-faint)', marginLeft: 'auto' }} />
                        </Link>
                        <Link to="/attendance" className="quick-action">
                            <ClipboardCheck size={14} style={{ color: '#6ee7b7' }} />
                            Mark Attendance
                            <ArrowRight size={12} style={{ color: 'var(--text-faint)', marginLeft: 'auto' }} />
                        </Link>
                    </div>
                </div>
            </div>

            {error && (
                <div className="card animate-in delay-1" style={{ padding: '0.875rem 1.25rem', marginBottom: '1rem', borderColor: 'rgba(251,113,133,0.12)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fb7185' }} />
                    <span style={{ fontSize: '12px', fontWeight: 500, color: '#fda4af' }}>
                        Unable to connect to backend. Check if the server is running.
                    </span>
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" style={{ marginBottom: '1.5rem' }}>
                <div className="stat-card indigo animate-in delay-1">
                    <div className="flex items-center justify-between" style={{ marginBottom: '1rem' }}>
                        <div className="stat-icon indigo">
                            <Users size={20} />
                        </div>
                        <span className="badge badge-indigo">{totalEmployees > 0 ? '+' + totalEmployees : '—'}</span>
                    </div>
                    <p style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', color: '#c7d2fe', lineHeight: 1, marginBottom: '0.25rem' }}>
                        {totalEmployees}
                    </p>
                    <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                        Total Employees
                    </p>
                    {totalEmployees > 0 && (
                        <div className="progress-track" style={{ marginTop: '0.75rem' }}>
                            <div className="progress-fill indigo" style={{ width: '100%' }} />
                        </div>
                    )}
                </div>

                <div className="stat-card emerald animate-in delay-2">
                    <div className="flex items-center justify-between" style={{ marginBottom: '1rem' }}>
                        <div className="stat-icon emerald">
                            <Briefcase size={20} />
                        </div>
                        {departments.length > 0 && (
                            <span className="badge badge-emerald">{departments.slice(0, 2).join(', ')}</span>
                        )}
                    </div>
                    <p style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', color: '#a7f3d0', lineHeight: 1, marginBottom: '0.25rem' }}>
                        {departments.length}
                    </p>
                    <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                        Departments
                    </p>
                    {departments.length > 0 && (
                        <div className="progress-track" style={{ marginTop: '0.75rem' }}>
                            <div className="progress-fill emerald" style={{ width: `${Math.min(departments.length * 20, 100)}%` }} />
                        </div>
                    )}
                </div>

                <div className="stat-card rose animate-in delay-3">
                    <div className="flex items-center justify-between" style={{ marginBottom: '1rem' }}>
                        <div className="stat-icon rose">
                            <CalendarCheck size={20} />
                        </div>
                        <span className="badge badge-rose">Live</span>
                    </div>
                    <p style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', color: '#fecdd3', lineHeight: 1, marginBottom: '0.25rem' }}>
                        {totalEmployees > 0 ? 'Active' : '—'}
                    </p>
                    <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                        Attendance Tracking
                    </p>
                    <div className="progress-track" style={{ marginTop: '0.75rem' }}>
                        <div className="progress-fill rose" style={{ width: totalEmployees > 0 ? '60%' : '0%' }} />
                    </div>
                </div>
            </div>

            {/* Recent Employees */}
            <div className="card animate-in delay-4" style={{ padding: '1.5rem' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '1.25rem' }}>
                    <div className="flex items-center gap-2.5">
                        <div className="section-icon indigo">
                            <TrendingUp size={15} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                                Recent Employees
                            </h2>
                            <p style={{ fontSize: '11px', color: 'var(--text-faint)' }}>
                                Latest additions to your team
                            </p>
                        </div>
                    </div>
                    <span className="badge badge-indigo">{totalEmployees} total</span>
                </div>

                {totalEmployees === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
                        <div style={{
                            width: '48px', height: '48px', borderRadius: '12px',
                            margin: '0 auto 0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)'
                        }}>
                            <Users size={20} style={{ color: 'var(--text-faint)' }} />
                        </div>
                        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                            No employees yet
                        </p>
                        <p style={{ fontSize: '11px', color: 'var(--text-faint)', marginBottom: '1rem' }}>
                            Get started by adding your first team member
                        </p>
                        <Link to="/employees" className="quick-action" style={{ display: 'inline-flex' }}>
                            <UserPlus size={13} style={{ color: '#818cf8' }} />
                            Add Employee
                        </Link>
                    </div>
                ) : (
                    <div>
                        {employees?.slice(0, 6).map((emp, i) => (
                            <div
                                key={emp.id}
                                className="flex items-center justify-between animate-in"
                                style={{
                                    padding: '0.625rem 0.75rem',
                                    borderRadius: '10px',
                                    transition: 'background 0.15s ease',
                                    animationDelay: `${(i + 4) * 50}ms`,
                                    cursor: 'default',
                                }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'; }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                            >
                                <div className="flex items-center gap-2.5">
                                    <div className={`avatar avatar-sm ${getAvatarClass(emp.full_name)}`}>
                                        {emp.full_name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                            {emp.full_name}
                                        </p>
                                        <p style={{ fontSize: '11px', color: 'var(--text-faint)' }}>
                                            {emp.email}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="badge badge-indigo">{emp.department}</span>
                                    <span style={{
                                        fontSize: '11px', fontFamily: 'monospace',
                                        padding: '2px 8px', borderRadius: '5px',
                                        background: 'rgba(255,255,255,0.03)', color: 'var(--text-faint)',
                                        border: '1px solid var(--border-subtle)'
                                    }}>
                                        {emp.employee_id}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {totalEmployees > 6 && (
                            <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '0.5rem', paddingTop: '0.75rem', textAlign: 'center' }}>
                                <Link
                                    to="/employees"
                                    style={{ fontSize: '12px', fontWeight: 500, color: '#818cf8', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                >
                                    View all {totalEmployees} employees
                                    <ArrowRight size={12} />
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
