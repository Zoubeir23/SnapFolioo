import React, { memo } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
    fullScreen?: boolean;
}

function LoadingComponent({ size = 'md', text, fullScreen = false }: LoadingProps) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    const containerClasses = fullScreen
        ? 'fixed inset-0 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md z-50 flex items-center justify-center'
        : 'flex items-center justify-center p-8';

    return (
        <div className={containerClasses}>
            <div className="text-center space-y-4 animate-fade-in">
                <div className="relative inline-flex items-center justify-center">
                    {/* Cercle de fond animé */}
                    <div className={`absolute ${sizeClasses[size]} rounded-full bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-accent-500/20 animate-pulse`}></div>
                    {/* Loader principal */}
                    <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-600 dark:text-blue-400 relative z-10`} strokeWidth={2.5} />
                </div>
                {text && (
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base font-medium animate-pulse">
                        {text}
                    </p>
                )}
            </div>
        </div>
    );
}

// Mémorisation pour éviter les re-renders inutiles
export const Loading = memo(LoadingComponent);

