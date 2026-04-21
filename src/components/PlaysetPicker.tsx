import { playsets } from '../data/playsets';

interface Props {
  selected: string;
  onSelect: (id: string) => void;
}

export function PlaysetPicker({ selected, onSelect }: Props) {
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Choose a Playset
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Each playset provides themed relationships, needs, locations, and objects.
      </p>

      <div className="space-y-3">
        {playsets.map((playset) => (
          <button
            key={playset.id}
            onClick={() => onSelect(playset.id)}
            className={`w-full p-4 rounded-lg border text-left transition-all
              ${selected === playset.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-500'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800'
              }`}
          >
            <div className="font-semibold text-gray-900 dark:text-gray-100">
              {playset.name}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {playset.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
