import { Loader2 } from 'lucide-react';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
    fullScreen?: boolean;
}

export function Loading({ size = 'md', text, fullScreen = false }: LoadingProps) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    const containerClasses = fullScreen
        ? 'fixed inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center'
        : 'flex items-center justify-center p-8';

    return (
        <div className={containerClasses}>
            <div className="text-center">
                <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-600 mx-auto mb-2`} />
                {text && <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">{text}</p>}
            </div>
        </div>
    );
}

