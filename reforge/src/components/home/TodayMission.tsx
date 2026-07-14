interface TodayMissionProps {
  messages: string[];
}

export function TodayMission({ messages }: TodayMissionProps) {
  if (messages.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-electric-500/20 to-emerald-500/20 border border-electric-500/30 rounded-xl p-4">
      <h2 className="text-sm font-medium text-electric-400 uppercase tracking-wider mb-2">Today's Mission</h2>
      <ul className="space-y-1">
        {messages.map((msg, i) => (
          <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
            <span className="text-electric-400 mt-0.5">•</span>
            {msg}
          </li>
        ))}
      </ul>
    </div>
  );
}