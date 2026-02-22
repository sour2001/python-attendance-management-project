import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { UserPlus, Trash2, Users, Mail, Hash, Building2 } from 'lucide-react';
import { useEmployees, useCreateEmployee, useDeleteEmployee } from '../hooks/useEmployees';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import Table from '../components/Table';
import Spinner from '../components/Spinner';
import type { Employee } from '../types';
import { isAxiosError } from 'axios';

const avatarGradients = ['avatar-a', 'avatar-b', 'avatar-c', 'avatar-d', 'avatar-e', 'avatar-f'];
function getAvatarClass(name: string) {
    return avatarGradients[name.charCodeAt(0) % avatarGradients.length];
}

const employeeSchema = z.object({
    employee_id: z.string().min(1, 'Required').max(50),
    full_name: z.string().min(1, 'Required').max(255),
    email: z.string().min(1, 'Required').email('Invalid email'),
    department: z.string().min(1, 'Required').max(100),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

export default function Employees() {
    const { data: employees, isLoading, error: fetchError } = useEmployees();
    const createMutation = useCreateEmployee();
    const deleteMutation = useDeleteEmployee();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<EmployeeFormData>({
        resolver: zodResolver(employeeSchema),
        defaultValues: { employee_id: '', full_name: '', email: '', department: '' },
    });

    const onSubmit = async (data: EmployeeFormData) => {
        try {
            await createMutation.mutateAsync(data);
            toast.success(`${data.full_name} has been added!`);
            reset();
        } catch (err: unknown) {
            if (isAxiosError(err)) {
                toast.error(err.response?.data?.error?.message || 'Failed to create employee');
            } else {
                toast.error('An unexpected error occurred');
            }
        }
    };

    const handleDelete = async (employeeId: string, name: string) => {
        if (!window.confirm(`Remove "${name}"? This action cannot be undone.`)) return;
        try {
            await deleteMutation.mutateAsync(employeeId);
            toast.success(`${name} has been removed`);
        } catch (err: unknown) {
            if (isAxiosError(err)) {
                toast.error(err.response?.data?.error?.message || 'Failed to delete');
            } else {
                toast.error('An unexpected error occurred');
            }
        }
    };

    const columns = [
        {
            key: 'full_name',
            header: 'Employee',
            render: (row: Employee) => (
                <div className="flex items-center gap-2.5">
                    <div className={`avatar avatar-sm ${getAvatarClass(row.full_name)}`}>
                        {row.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                            {row.full_name}
                        </p>
                        <div className="flex items-center gap-1" style={{ marginTop: '1px' }}>
                            <Hash size={9} style={{ color: 'var(--text-faint)' }} />
                            <p style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text-faint)' }}>
                                {row.employee_id}
                            </p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            key: 'email',
            header: 'Email',
            render: (row: Employee) => (
                <div className="flex items-center gap-1.5">
                    <Mail size={12} style={{ color: 'var(--text-faint)' }} />
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{row.email}</span>
                </div>
            ),
        },
        {
            key: 'department',
            header: 'Department',
            render: (row: Employee) => (
                <span className="badge badge-indigo">
                    <Building2 size={10} />
                    {row.department}
                </span>
            ),
        },
        {
            key: 'actions',
            header: '',
            render: (row: Employee) => (
                <button
                    className="btn btn-ghost"
                    onClick={() => handleDelete(row.employee_id, row.full_name)}
                    title={`Delete ${row.full_name}`}
                >
                    <Trash2 size={14} style={{ color: '#fda4af' }} />
                </button>
            ),
        },
    ];

    return (
        <div>
            {/* Header */}
            <div className="animate-in" style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.3rem' }}>
                    <span className="gradient-text">Employees</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '400px' }}>
                    Add new team members, view your roster, or remove employees from the system.
                </p>
            </div>

            {/* Add Employee */}
            <div className="card animate-in delay-1" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="flex items-center gap-2.5" style={{ marginBottom: '1.25rem' }}>
                    <div className="section-icon indigo">
                        <UserPlus size={15} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>New Employee</h2>
                        <p style={{ fontSize: '11px', color: 'var(--text-faint)' }}>Fill in the details to add a team member</p>
                    </div>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" style={{ marginBottom: '1rem' }}>
                        <FormInput id="employee_id" label="Employee ID" placeholder="E001" error={errors.employee_id?.message} {...register('employee_id')} />
                        <FormInput id="full_name" label="Full Name" placeholder="John Doe" error={errors.full_name?.message} {...register('full_name')} />
                        <FormInput id="email" label="Email" type="email" placeholder="john@example.com" error={errors.email?.message} {...register('email')} />
                        <FormInput id="department" label="Department" placeholder="Engineering" error={errors.department?.message} {...register('department')} />
                    </div>
                    <Button type="submit" isLoading={createMutation.isPending} icon={<UserPlus size={14} />}>
                        Add Employee
                    </Button>
                </form>
            </div>

            {/* Roster Header */}
            <div className="flex items-center justify-between animate-in delay-2" style={{ marginBottom: '0.75rem' }}>
                <div className="flex items-center gap-2.5">
                    <div className="section-icon emerald">
                        <Users size={15} />
                    </div>
                    <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>Team Roster</h2>
                </div>
                {employees && employees.length > 0 && (
                    <span className="badge badge-emerald">{employees.length} members</span>
                )}
            </div>

            {fetchError && (
                <div className="card" style={{ padding: '0.875rem 1.25rem', marginBottom: '0.75rem', borderColor: 'rgba(251,113,133,0.12)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fb7185' }} />
                    <span style={{ fontSize: '12px', fontWeight: 500, color: '#fda4af' }}>Failed to load employees. Check backend.</span>
                </div>
            )}

            <div className="animate-in delay-3">
                {isLoading ? (
                    <Spinner />
                ) : (
                    <Table columns={columns} data={employees ?? []} keyExtractor={(row) => row.id}
                        emptyMessage="No employees yet. Use the form above to add your first team member." />
                )}
            </div>
        </div>
    );
}
