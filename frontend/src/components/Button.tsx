import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    isLoading?: boolean;
    icon?: ReactNode;
    children: ReactNode;
}

const variantClass: Record<string, string> = {
    primary: 'btn btn-primary',
    secondary: 'btn btn-secondary',
    danger: 'btn btn-danger',
    ghost: 'btn btn-ghost',
};

export default function Button({
    variant = 'primary',
    isLoading = false,
    icon,
    children,
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            disabled={disabled || isLoading}
            className={variantClass[variant]}
        >
            {isLoading ? (
                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
            ) : icon ? (
                icon
            ) : null}
            {children}
        </button>
    );
}
