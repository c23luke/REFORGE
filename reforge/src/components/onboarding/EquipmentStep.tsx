import { useAppState } from '../../context/AppContext';
import type { GymType, Equipment } from '../../types';

interface EquipmentStepProps {
  onNext: () => void;
}

const gymTypes: { value: GymType; label: string }[] = [
  { value: 'commercial', label: 'Commercial Gym' },
  { value: 'home', label: 'Home Gym' },
  { value: 'crossfit', label: 'CrossFit Box' },
  { value: 'hotel', label: 'Hotel Gym' },
];

const equipmentOptions: { value: Equipment; label: string }[] = [
  { value: 'barbell', label: 'Barbell' },
  { value: 'dumbbells', label: 'Dumbbells' },
  { value: 'kettlebells', label: 'Kettlebells' },
  { value: 'cables', label: 'Cables' },
  { value: 'machines', label: 'Machines' },
  { value: 'bands', label: 'Resistance Bands' },
  { value: 'bodyweight', label: 'Bodyweight' },
];

export function EquipmentStep({ onNext }: EquipmentStepProps) {
  const { state, dispatch } = useAppState();
  const gymType = state.user?.gymType;
  const equipment = state.user?.equipment ?? [];

  const toggleEquipment = (eq: Equipment) => {
    const updated = equipment.includes(eq)
      ? equipment.filter(e => e !== eq)
      : [...equipment, eq];
    dispatch({ type: 'UPDATE_USER', payload: { equipment: updated } });
  };

  const handleNext = () => {
    if (gymType && equipment.length > 0) {
      onNext();
    }
  };

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Your Setup</h2>
      <p className="text-gray-500 text-sm mb-6">Where do you train and what equipment do you have access to?</p>

      <div className="mb-6">
        <label className="text-sm text-gray-400 mb-2 block">Gym Type</label>
        <div className="grid grid-cols-2 gap-2">
          {gymTypes.map(gt => (
            <button
              key={gt.value}
              onClick={() => dispatch({ type: 'UPDATE_USER', payload: { gymType: gt.value } })}
              className={`py-2.5 rounded-lg text-sm font-medium transition-colors ${
                gymType === gt.value
                  ? 'bg-electric-500 text-white'
                  : 'bg-surface-800 border border-surface-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              {gt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-400 mb-2 block">Available Equipment</label>
        <div className="grid grid-cols-2 gap-2">
          {equipmentOptions.map(eq => (
            <button
              key={eq.value}
              onClick={() => toggleEquipment(eq.value)}
              className={`py-2.5 rounded-lg text-sm font-medium transition-colors ${
                equipment.includes(eq.value)
                  ? 'bg-electric-500 text-white'
                  : 'bg-surface-800 border border-surface-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              {eq.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={!gymType || equipment.length === 0}
        className="w-full mt-8 bg-electric-500 hover:bg-electric-400 disabled:bg-surface-600 disabled:text-gray-500 text-white font-medium py-3 rounded-xl transition-colors"
      >
        Continue
      </button>
    </div>
  );
}