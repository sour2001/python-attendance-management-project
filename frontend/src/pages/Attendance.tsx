import { useState } from 'react';
import toast from 'react-hot-toast';
import { CalendarCheck, CheckCircle2, XCircle, Filter, Award, Clock, BarChart3 } from 'lucide-react';
import { useEmployees } from '../hooks/useEmployees';
import { useAttendance, useAttendanceSummary, useMarkAttendance } from '../hooks/useAttendance';
import Button from '../components/Button';
import Select from '../components/Select';
import FormInput from '../components/FormInput';
import Table from '../components/Table';
import Spinner from '../components/Spinner';
import type { AttendanceRecord } from '../types';
import { isAxiosError } from 'axios';

export default function Attendance() {
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [status, setStatus] = useState<'Present' | 'Absent'>('Present');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const { data: employees, isLoading: empLoading } = useEmployees();
    const { data: records, isLoading: attLoading } = useAttendance(selectedEmployee, fromDate, toDate);
    const { data: summary } = useAttendanceSummary(selectedEmployee);
    const markMutation = useMarkAttendance();

    const employeeOptions = (employees ?? []).map((e) => ({
        value: e.employee_id,
        label: `${e.employee_id} — ${e.full_name}`,
    }));

    const handleMark = async () => {
        if (!selectedEmployee) { toast.error('Please select an employee'); return; }
        if (!date) { toast.error('Please select a date'); return; }
        try {
            await markMutation.mutateAsync({ employee_id: selectedEmployee, attendance_date: date, status });
            toast.success(`Marked ${status.toLowerCase()} for ${selectedEmployee}`);
        } catch (err: unknown) {
            if (isAxiosError(err)) {
                toast.error(err.response?.data?.error?.message || 'Failed to mark attendance');
            } else {
                toast.error('An unexpected error occurred');
            }
        }
    };

    const columns = [
        {
            key: 'attendance_date',
            header: 'Date',
            render: (row: AttendanceRecord) => (
                <div className="flex items-center gap-1.5">
                    <Clock size={12} style={{ color: 'var(--text-faint)' }} />
                    <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)' }}>
                        {new Date(row.attendance_date).toLocaleDateString('en-US', {
                            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
                        })}
                    </span>
                </div>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (row: AttendanceRecord) =>
                row.status === 'Present' ? (
                    <span className="badge badge-emerald">
                        <CheckCircle2 size={11} /> Present
                    </span>
                ) : (
                    <span className="badge badge-rose">
                        <XCircle size={11} /> Absent
                    </span>
                ),
        },
    ];

    const totalRecords = records?.length ?? 0;
    const presentDays = records?.filter(r => r.status === 'Present').length ?? 0;
    const absentDays = records?.filter(r => r.status === 'Absent').length ?? 0;
    const attendanceRate = totalRecords > 0 ? Math.round((presentDays / totalRecords) * 100) : 0;

    return (
        <div>
            {/* Header */}
            <div className="animate-in" style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.3rem' }}>
                    <span className="gradient-text">Attendance</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '400px' }}>
                    Mark and view daily attendance records for your team.
                </p>
            </div>

            {/* Mark Attendance */}
            <div className="card animate-in delay-1" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="flex items-center gap-2.5" style={{ marginBottom: '1.25rem' }}>
                    <div className="section-icon indigo">
                        <CalendarCheck size={15} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>Mark Attendance</h2>
                        <p style={{ fontSize: '11px', color: 'var(--text-faint)' }}>Select employee, date, and status</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
                    {empLoading ? (
                        <div style={{ fontSize: '12px', color: 'var(--text-faint)', padding: '10px 0' }}>Loading...</div>
                    ) : (
                        <Select
                            id="employee-select"
                            label="Employee"
                            options={employeeOptions}
                            placeholder="Select employee"
                            value={selectedEmployee}
                            onChange={(e) => setSelectedEmployee(e.target.value)}
                        />
                    )}

                    <FormInput id="attendance-date" label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

                    <div className="flex flex-col gap-1.5">
                        <label style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                            Status
                        </label>
                        <div className="toggle-group">
                            <button
                                type="button"
                                onClick={() => setStatus('Present')}
                                className={`toggle-btn ${status === 'Present' ? 'active-present' : ''}`}
                            >
                                <CheckCircle2 size={12} /> Present
                            </button>
                            <button
                                type="button"
                                onClick={() => setStatus('Absent')}
                                className={`toggle-btn ${status === 'Absent' ? 'active-absent' : ''}`}
                            >
                                <XCircle size={12} /> Absent
                            </button>
                        </div>
                    </div>

                    <Button onClick={handleMark} isLoading={markMutation.isPending} icon={<CalendarCheck size={14} />}>
                        Mark Attendance
                    </Button>
                </div>
            </div>

            {/* Results */}
            {selectedEmployee && (
                <div className="animate-fade">
                    {/* Summary */}
                    {summary && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" style={{ marginBottom: '1.25rem' }}>
                            <div className="stat-card emerald">
                                <div className="flex items-center gap-2.5" style={{ marginBottom: '0.75rem' }}>
                                    <div className="stat-icon emerald"><Award size={18} /></div>
                                </div>
                                <p style={{ fontSize: '1.75rem', fontWeight: 800, color: '#a7f3d0', lineHeight: 1, marginBottom: '0.2rem' }}>
                                    {summary.present_days}
                                </p>
                                <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                                    Present Days
                                </p>
                                <div className="progress-track" style={{ marginTop: '0.6rem' }}>
                                    <div className="progress-fill emerald" style={{ width: totalRecords > 0 ? `${(presentDays / totalRecords) * 100}%` : '0%' }} />
                                </div>
                            </div>

                            <div className="stat-card rose">
                                <div className="flex items-center gap-2.5" style={{ marginBottom: '0.75rem' }}>
                                    <div className="stat-icon rose"><XCircle size={18} /></div>
                                </div>
                                <p style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fecdd3', lineHeight: 1, marginBottom: '0.2rem' }}>
                                    {absentDays}
                                </p>
                                <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                                    Absent Days
                                </p>
                                <div className="progress-track" style={{ marginTop: '0.6rem' }}>
                                    <div className="progress-fill rose" style={{ width: totalRecords > 0 ? `${(absentDays / totalRecords) * 100}%` : '0%' }} />
                                </div>
                            </div>

                            <div className="stat-card indigo">
                                <div className="flex items-center gap-2.5" style={{ marginBottom: '0.75rem' }}>
                                    <div className="stat-icon indigo"><BarChart3 size={18} /></div>
                                </div>
                                <p style={{ fontSize: '1.75rem', fontWeight: 800, color: '#c7d2fe', lineHeight: 1, marginBottom: '0.2rem' }}>
                                    {attendanceRate}%
                                </p>
                                <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                                    Attendance Rate
                                </p>
                                <div className="progress-track" style={{ marginTop: '0.6rem' }}>
                                    <div className="progress-fill indigo" style={{ width: `${attendanceRate}%` }} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Date Filter */}
                    <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem' }}>
                        <div className="flex items-center gap-1.5" style={{ marginBottom: '0.875rem' }}>
                            <Filter size={13} style={{ color: 'var(--text-faint)' }} />
                            <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                                Filter by Date Range
                            </span>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 items-end">
                            <FormInput id="from-date" label="From" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                            <FormInput id="to-date" label="To" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                            <Button variant="secondary" onClick={() => { setFromDate(''); setToDate(''); }}>Clear</Button>
                        </div>
                    </div>

                    {/* Records */}
                    <div className="flex items-center justify-between" style={{ marginBottom: '0.75rem' }}>
                        <div className="flex items-center gap-2.5">
                            <div className="section-icon indigo"><CalendarCheck size={15} /></div>
                            <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>Records</h2>
                        </div>
                        {totalRecords > 0 && <span className="badge badge-indigo">{totalRecords} records</span>}
                    </div>

                    {attLoading ? <Spinner /> : (
                        <Table columns={columns} data={records ?? []} keyExtractor={(row) => row.id}
                            emptyMessage="No attendance records found for this employee." />
                    )}
                </div>
            )}
        </div>
    );
}
