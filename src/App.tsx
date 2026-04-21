import { useState } from 'react';
import { useUrlState } from './hooks/useUrlState';
import { PlaysetPicker } from './components/PlaysetPicker';
import { PlayerInput } from './components/PlayerInput';
import { CircleDiagram } from './components/CircleDiagram';
import { RelationshipEditor } from './components/RelationshipEditor';
import { getPlayset } from './data/playsets';
import type { Relationship } from './types';

type Step = 'playset' | 'players' | 'setup';

function App() {
  const { state, setState, copyShareLink, reset } = useUrlState();
  const [step, setStep] = useState<Step>(() => {
    if (state.players.length > 0) return 'setup';
    if (state.playset) return 'players';
    return 'playset';
  });
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const playset = getPlayset(state.playset);

  const handlePlaysetSelect = (id: string) => {
    setState({ ...state, playset: id });
    setStep('players');
  };

  const handlePlayersChange = (players: string[]) => {
    // Initialize relationships array to match player count
    const relationships = players.map((_, i) => state.relationships[i] || {
      relationship: '',
      detail: '',
      detailType: 'need' as const,
    });
    setState({ ...state, players, relationships });
  };

  const handlePlayersDone = () => {
    setStep('setup');
  };

  const handleRelationshipSave = (rel: Relationship) => {
    if (editingIndex === null) return;
    const newRelationships = [...state.relationships];
    newRelationships[editingIndex] = rel;
    setState({ ...state, relationships: newRelationships });
    setEditingIndex(null);
  };

  const handleShare = async () => {
    await copyShareLink();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (confirm('Start over with a new setup?')) {
      reset();
      setStep('playset');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Fiasco Setup
          </h1>
          {step === 'setup' && (
            <div className="flex gap-2">
              <button
                onClick={handleShare}
                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {copied ? 'Copied!' : 'Share'}
              </button>
              <button
                onClick={handleReset}
                className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Progress indicator */}
      {step !== 'setup' && (
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <span className={step === 'playset' ? 'text-blue-600 font-medium' : 'text-gray-400'}>
              1. Playset
            </span>
            <span className="text-gray-300">&rarr;</span>
            <span className={step === 'players' ? 'text-blue-600 font-medium' : 'text-gray-400'}>
              2. Players
            </span>
            <span className="text-gray-300">&rarr;</span>
            <span className="text-gray-400">3. Setup</span>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {step === 'playset' && (
          <PlaysetPicker
            selected={state.playset}
            onSelect={handlePlaysetSelect}
          />
        )}

        {step === 'players' && (
          <>
            <button
              onClick={() => setStep('playset')}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-4"
            >
              &larr; Change playset
            </button>
            {playset && (
              <div className="mb-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <span className="text-sm text-gray-600 dark:text-gray-400">Playing: </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">{playset.name}</span>
              </div>
            )}
            <PlayerInput
              players={state.players}
              onPlayersChange={handlePlayersChange}
              onDone={handlePlayersDone}
            />
          </>
        )}

        {step === 'setup' && playset && (
          <>
            <div className="mb-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-center">
              <span className="font-medium text-gray-900 dark:text-gray-100">{playset.name}</span>
              <span className="text-gray-600 dark:text-gray-400"> &bull; {state.players.length} players</span>
            </div>
            <CircleDiagram
              setup={state}
              onEditRelationship={setEditingIndex}
            />
          </>
        )}
      </main>

      {/* Relationship editor modal */}
      {editingIndex !== null && playset && (
        <RelationshipEditor
          playerA={state.players[editingIndex]}
          playerB={state.players[(editingIndex + 1) % state.players.length]}
          playset={playset}
          current={state.relationships[editingIndex]}
          onSave={handleRelationshipSave}
          onCancel={() => setEditingIndex(null)}
        />
      )}
    </div>
  );
}

export default App;
