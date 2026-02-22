import { Loader2 } from 'lucide-react';

export default function Spinner({ size = 28 }: { size?: number }) {
    return (
        <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
                <Loader2
                    size={size}
                    style={{ color: '#6366f1', animation: 'spin 1s linear infinite' }}
                />
                <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>
                    Loading...
                </span>
            </div>
        </div>
    );
}
