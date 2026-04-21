import { useState } from 'react';
import type { Relationship, Playset } from '../types';

interface Props {
  playerA: string;
  playerB: string;
  playset: Playset;
  current?: Relationship;
  onSave: (rel: Relationship) => void;
  onCancel: () => void;
}

type Step = 'relationship' | 'detailType' | 'detail';

export function RelationshipEditor({ playerA, playerB, playset, current, onSave, onCancel }: Props) {
  const [step, setStep] = useState<Step>(current?.relationship ? 'detailType' : 'relationship');
  const [relationship, setRelationship] = useState(current?.relationship ?? '');
  const [detailType, setDetailType] = useState<'need' | 'location' | 'object' | null>(current?.detailType ?? null);
  const handleSelectRelationship = (cat: string, opt: string) => {
    setRelationship(`${cat}: ${opt}`);
    setStep('detailType');
  };

  const handleSelectDetailType = (type: 'need' | 'location' | 'object') => {
    setDetailType(type);
    setStep('detail');
  };

  const handleSelectDetail = (cat: string, opt: string) => {
    const fullDetail = `${cat}: ${opt}`;
    onSave({ relationship, detail: fullDetail, detailType: detailType! });
  };

  const getDetailOptions = () => {
    switch (detailType) {
      case 'need': return playset.needs;
      case 'location': return playset.locations;
      case 'object': return playset.objects;
      default: return [];
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 w-full sm:max-w-lg sm:rounded-xl max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {playerA} &harr; {playerB}
            </div>
            <div className="font-semibold text-gray-900 dark:text-gray-100">
              {step === 'relationship' && 'Choose Relationship'}
              {step === 'detailType' && 'Attach a...'}
              {step === 'detail' && `Choose ${detailType?.charAt(0).toUpperCase()}${detailType?.slice(1)}`}
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {step === 'relationship' && (
            <div className="space-y-4">
              {playset.relationships.map((cat) => (
                <div key={cat.name}>
                  <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    {cat.name}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {cat.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelectRelationship(cat.name, opt)}
                        className="p-2 text-left text-sm rounded-lg border border-gray-200 dark:border-gray-700
                          hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20
                          text-gray-900 dark:text-gray-100 transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 'detailType' && (
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg mb-4">
                <div className="text-sm text-gray-500 dark:text-gray-400">Relationship</div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{relationship}</div>
              </div>
              <button
                onClick={() => handleSelectDetailType('need')}
                className="w-full p-4 text-left rounded-lg border border-gray-200 dark:border-gray-700
                  hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <div className="font-semibold text-red-600 dark:text-red-400">Need</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Something one or both of you desperately want</div>
              </button>
              <button
                onClick={() => handleSelectDetailType('location')}
                className="w-full p-4 text-left rounded-lg border border-gray-200 dark:border-gray-700
                  hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              >
                <div className="font-semibold text-blue-600 dark:text-blue-400">Location</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">A place important to your relationship</div>
              </button>
              <button
                onClick={() => handleSelectDetailType('object')}
                className="w-full p-4 text-left rounded-lg border border-gray-200 dark:border-gray-700
                  hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
              >
                <div className="font-semibold text-amber-600 dark:text-amber-400">Object</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">A thing that connects you</div>
              </button>
            </div>
          )}

          {step === 'detail' && (
            <div className="space-y-4">
              <button
                onClick={() => setStep('detailType')}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                &larr; Change detail type
              </button>
              {getDetailOptions().map((cat) => (
                <div key={cat.name}>
                  <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    {cat.name}
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {cat.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelectDetail(cat.name, opt)}
                        className="p-2 text-left text-sm rounded-lg border border-gray-200 dark:border-gray-700
                          hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20
                          text-gray-900 dark:text-gray-100 transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
