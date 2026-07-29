
import React from 'react';
import { calculateResumeScore } from '../../utils/resumeScoring';
import { Resume } from '../../lib/supabase';
import { TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

export function ScoreGauge({ resume }: { resume: Resume }) {
  const { total, details } = calculateResumeScore(resume);
  const [showDetails, setShowDetails] = React.useState(false);

  const getColor = (s: number) => {
    if (s < 50) return 'text-red-500 bg-red-500';
    if (s < 80) return 'text-orange-500 bg-orange-500';
    return 'text-green-500 bg-green-500';
  };

  const colorClass = getColor(total);

  return (
    <div className="relative">
        <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-all"
        >
            <div className="relative w-8 h-8 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#eee"
                        strokeWidth="4"
                    />
                    <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeDasharray={`${total}, 100`}
                        className={colorClass.split(' ')[0]}
                    />
                </svg>
                <span className="absolute text-[10px] font-bold">{total}</span>
            </div>
            <span className="text-sm font-medium hidden sm:inline">Score</span>
        </button>

        {showDetails && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white dark:bg-neutral-800 rounded-xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-4 z-50">
                <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-neutral-900 dark:text-white">Qualité du CV</h4>
                    <span className={`text-sm font-bold ${colorClass.split(' ')[0]}`}>{total}/100</span>
                </div>
                <div className="space-y-3">
                    {details.map((detail, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                            {detail.isComplete ? (
                                <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                            ) : (
                                <AlertCircle size={16} className="text-neutral-400 mt-0.5 flex-shrink-0" />
                            )}
                            <div>
                                <p className={`font-medium ${detail.isComplete ? 'text-neutral-700 dark:text-neutral-300' : 'text-neutral-500'}`}>{detail.label}</p>
                                {!detail.isComplete && (
                                    <p className="text-xs text-neutral-400">
                                        +{detail.max - detail.earned} pts à gagner
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
}
