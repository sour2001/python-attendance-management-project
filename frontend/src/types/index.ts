// ── Employee types ───────────────────────────────────────────────────────────
export interface Employee {
    id: number;
    employee_id: string;
    full_name: string;
    email: string;
    department: string;
    created_at: string | null;
}

export interface EmployeeCreate {
    employee_id: string;
    full_name: string;
    email: string;
    department: string;
}

// ── Attendance types ─────────────────────────────────────────────────────────
export interface AttendanceRecord {
    id: number;
    employee_id: string;
    attendance_date: string;
    status: 'Present' | 'Absent';
    created_at: string | null;
}

export interface AttendanceCreate {
    employee_id: string;
    attendance_date: string;
    status: 'Present' | 'Absent';
}

export interface AttendanceSummary {
    employee_id: string;
    present_days: number;
    records: AttendanceRecord[];
}

// ── API Response types ───────────────────────────────────────────────────────
export interface ApiSuccessResponse<T> {
    ok: true;
    data: T;
}

export interface ApiErrorResponse {
    ok: false;
    error: {
        code: number;
        message: string;
    };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
