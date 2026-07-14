import { useAppState } from '../../context/AppContext';
import { CoachMessage } from '../layout/CoachMessage';

export function CoachRecommendation() {
  const { state, dispatch } = useAppState();

  const activeMessages = state.coachMessages.filter(m => !m.dismissed);

  if (activeMessages.length === 0) return null;

  return (
    <div className="space-y-2">
      {activeMessages.slice(0, 3).map(msg => (
        <CoachMessage
          key={msg.id}
          message={msg}
          onDismiss={(id) => dispatch({ type: 'DISMISS_COACH_MESSAGE', payload: id })}
        />
      ))}
    </div>
  );
}