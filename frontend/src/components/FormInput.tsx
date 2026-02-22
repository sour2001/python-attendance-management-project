import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
    ({ label, error, id, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor={id}
                    style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}
                >
                    {label}
                </label>
                <input
                    ref={ref}
                    id={id}
                    {...props}
                    className={`input-field ${error ? 'error' : ''}`}
                />
                {error && (
                    <span className="text-xs font-medium" style={{ color: '#fb7185' }}>{error}</span>
                )}
            </div>
        );
    }
);

FormInput.displayName = 'FormInput';
export default FormInput;
