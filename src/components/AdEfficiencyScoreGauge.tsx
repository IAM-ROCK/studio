
"use client";

interface AdEfficiencyScoreGaugeProps {
    score: number;
}

export function AdEfficiencyScoreGauge({ score }: AdEfficiencyScoreGaugeProps) {
    const getScoreColor = () => {
        if (score > 80) return "#22c55e"; // green-500
        if (score > 60) return "#f59e0b"; // amber-500
        return "#ef4444"; // red-500
    };

    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative w-48 h-24 overflow-hidden">
            <svg className="w-full h-full transform -rotate-90">
                <circle
                    className="text-gray-200"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="96"
                    cy="96"
                />
                <circle
                    style={{ stroke: getScoreColor() }}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    fill="transparent"
                    r="40"
                    cx="96"
                    cy="96"
                />
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-3xl font-bold" style={{ color: getScoreColor() }}>
                {score}
            </div>
        </div>
    );
}
