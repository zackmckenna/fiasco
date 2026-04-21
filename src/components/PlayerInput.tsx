import { useState } from 'react';

interface Props {
  players: string[];
  onPlayersChange: (players: string[]) => void;
  onDone: () => void;
}

export function PlayerInput({ players, onPlayersChange, onDone }: Props) {
  const [newName, setNewName] = useState('');

  const addPlayer = () => {
    const name = newName.trim();
    if (name && !players.includes(name)) {
      onPlayersChange([...players, name]);
      setNewName('');
    }
  };

  const removePlayer = (index: number) => {
    onPlayersChange(players.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addPlayer();
    }
  };

  const canProceed = players.length >= 3 && players.length <= 5;

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Who's playing?
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Add 3-5 players in seating order around the table.
      </p>

      {/* Player list */}
      <div className="space-y-2 mb-4">
        {players.map((name, i) => (
          <div
            key={i}
            className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
          >
            <span className="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300">
              {i + 1}
            </span>
            <span className="flex-1 text-gray-900 dark:text-gray-100">{name}</span>
            <button
              onClick={() => removePlayer(i)}
              className="p-1 text-gray-400 hover:text-red-500 transition-colors"
              aria-label={`Remove ${name}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Add player input */}
      {players.length < 5 && (
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter name..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
              bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addPlayer}
            disabled={!newName.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium
              hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Add
          </button>
        </div>
      )}

      {/* Continue button */}
      <button
        onClick={onDone}
        disabled={!canProceed}
        className="w-full py-3 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900
          rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200
          disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {canProceed
          ? `Continue with ${players.length} players`
          : `Need ${3 - players.length} more player${3 - players.length === 1 ? '' : 's'}`}
      </button>
    </div>
  );
}
