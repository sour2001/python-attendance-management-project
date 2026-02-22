import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import type { AttendanceRecord, AttendanceCreate, AttendanceSummary, ApiSuccessResponse } from '../types';

/** Fetch attendance records for an employee (with optional date range) */
export function useAttendance(employeeId: string, from?: string, to?: string) {
    return useQuery<AttendanceRecord[]>({
        queryKey: ['attendance', employeeId, from, to],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (from) params.append('from', from);
            if (to) params.append('to', to);
            const url = `/api/attendance/${employeeId}${params.toString() ? '?' + params.toString() : ''}`;
            const { data } = await apiClient.get<ApiSuccessResponse<AttendanceRecord[]>>(url);
            return data.data;
        },
        enabled: !!employeeId,
    });
}

/** Fetch attendance summary for an employee */
export function useAttendanceSummary(employeeId: string) {
    return useQuery<AttendanceSummary>({
        queryKey: ['attendance-summary', employeeId],
        queryFn: async () => {
            const { data } = await apiClient.get<ApiSuccessResponse<AttendanceSummary>>(
                `/api/attendance-summary/${employeeId}`
            );
            return data.data;
        },
        enabled: !!employeeId,
    });
}

/** Mark attendance for an employee */
export function useMarkAttendance() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: AttendanceCreate) => {
            const { data } = await apiClient.post<ApiSuccessResponse<AttendanceRecord>>('/api/attendance', payload);
            return data.data;
        },
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ['attendance', variables.employee_id] });
            queryClient.invalidateQueries({ queryKey: ['attendance-summary', variables.employee_id] });
        },
    });
}
