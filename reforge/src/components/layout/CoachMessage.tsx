import type { CoachMessage as CoachMessageType } from '../../types';

interface CoachMessageProps {
  message: CoachMessageType;
  onDismiss?: (id: string) => void;
}

export function CoachMessage({ message, onDismiss }: CoachMessageProps) {
  const typeStyles = {
    recommendation: 'border-l-electric-500',
    feedback: 'border-l-emerald-500',
    observation: 'border-l-amber-500',
    milestone: 'border-l-emerald-500',
  };

  const typeIcons = {
    recommendation: '💡',
    feedback: '🎯',
    observation: '👁',
    milestone: '🏆',
  };

  return (
    <div className={`bg-surface-800 border border-surface-700 rounded-lg p-3 border-l-2 ${typeStyles[message.type]}`}>
      <div className="flex items-start gap-2">
        <span className="text-sm mt-0.5">{typeIcons[message.type]}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-white font-medium">{message.message}</p>
          <p className="text-xs text-gray-500 mt-1">{message.reason}</p>
        </div>
        {onDismiss && (
          <button
            onClick={() => onDismiss(message.id)}
            className="text-gray-600 hover:text-gray-400 text-xs p-1"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}