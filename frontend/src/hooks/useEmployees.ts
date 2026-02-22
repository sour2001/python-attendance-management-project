import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import type { Employee, EmployeeCreate, ApiSuccessResponse } from '../types';

/** Fetch all employees */
export function useEmployees() {
    return useQuery<Employee[]>({
        queryKey: ['employees'],
        queryFn: async () => {
            const { data } = await apiClient.get<ApiSuccessResponse<Employee[]>>('/api/employees');
            return data.data;
        },
    });
}

/** Create a new employee */
export function useCreateEmployee() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: EmployeeCreate) => {
            const { data } = await apiClient.post<ApiSuccessResponse<Employee>>('/api/employees', payload);
            return data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
        },
    });
}

/** Delete an employee */
export function useDeleteEmployee() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (employeeId: string) => {
            await apiClient.delete(`/api/employees/${employeeId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employees'] });
            queryClient.invalidateQueries({ queryKey: ['attendance'] });
        },
    });
}
