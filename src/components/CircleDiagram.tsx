import type { FiascoSetup } from '../types';

interface Props {
  setup: FiascoSetup;
  onEditRelationship?: (index: number) => void;
}

const DETAIL_COLORS = {
  need: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', label: 'NEED' },
  location: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', label: 'LOCATION' },
  object: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', label: 'OBJECT' },
};

export function CircleDiagram({ setup, onEditRelationship }: Props) {
  const { players, relationships } = setup;
  const count = players.length;

  if (count < 3) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        Add at least 3 players to see the diagram
      </div>
    );
  }

  // Calculate positions in a circle
  const centerX = 200;
  const centerY = 200;
  const radius = 150;

  const positions = players.map((_, i) => {
    // Start from top (-90 degrees) and go clockwise
    const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  return (
    <div className="w-full max-w-lg mx-auto">
      <svg viewBox="0 0 400 400" className="w-full">
        {/* Draw edges */}
        {players.map((_, i) => {
          const next = (i + 1) % count;
          return (
            <line
              key={`edge-${i}`}
              x1={positions[i].x}
              y1={positions[i].y}
              x2={positions[next].x}
              y2={positions[next].y}
              className="stroke-gray-300 dark:stroke-gray-600"
              strokeWidth="2"
            />
          );
        })}

        {/* Draw player nodes */}
        {players.map((name, i) => (
          <g key={`player-${i}`}>
            <circle
              cx={positions[i].x}
              cy={positions[i].y}
              r="30"
              className="fill-white dark:fill-gray-800 stroke-gray-400 dark:stroke-gray-500"
              strokeWidth="2"
            />
            <text
              x={positions[i].x}
              y={positions[i].y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-gray-900 dark:fill-gray-100 text-sm font-medium"
              style={{ fontSize: '12px' }}
            >
              {name.length > 8 ? name.slice(0, 7) + '...' : name}
            </text>
          </g>
        ))}
      </svg>

      {/* Relationship cards below */}
      <div className="mt-6 space-y-3">
        {players.map((_, i) => {
          const next = (i + 1) % count;
          const rel = relationships[i];
          const colors = rel?.detailType ? DETAIL_COLORS[rel.detailType] : null;

          return (
            <button
              key={`rel-${i}`}
              onClick={() => onEditRelationship?.(i)}
              className={`w-full p-3 rounded-lg border text-left transition-colors
                ${rel?.relationship
                  ? 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  : 'border-dashed border-gray-300 dark:border-gray-600 hover:border-gray-400'}
                bg-white dark:bg-gray-800`}
            >
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                <span className="font-medium text-gray-900 dark:text-gray-100">{players[i]}</span>
                <span>&harr;</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">{players[next]}</span>
              </div>
              {rel?.relationship ? (
                <>
                  <div className="font-medium text-gray-900 dark:text-gray-100">
                    {rel.relationship}
                  </div>
                  {rel.detail && colors && (
                    <div className={`mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs ${colors.bg} ${colors.text}`}>
                      <span className="font-semibold">{colors.label}:</span>
                      <span>{rel.detail}</span>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-gray-400 dark:text-gray-500 italic">
                  Tap to add relationship
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
