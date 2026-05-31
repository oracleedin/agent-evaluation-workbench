interface ScoreBarProps {
  label: string;
  score: number;
  maxScore?: number;
  showValue?: boolean;
}

export default function ScoreBar({
  label,
  score,
  maxScore = 5,
  showValue = true,
}: ScoreBarProps) {
  const percentage = (score / maxScore) * 100;

  const getColor = () => {
    if (score >= 4) return 'bg-emerald-500';
    if (score >= 3) return 'bg-blue-500';
    if (score >= 2) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-600">{label}</span>
        {showValue && (
          <span className="font-medium text-gray-900">{score}/{maxScore}</span>
        )}
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${getColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}