import React, { useState } from 'react';
import { Plus, X, DollarSign, Clock, Users } from 'lucide-react';

export function MarketCreator({ onCreateMarket }) {
  const [question, setQuestion] = useState('');
  const [outcomes, setOutcomes] = useState([{ id: '1', name: '' }, { id: '2', name: '' }]);
  const [isCreating, setIsCreating] = useState(false);

  const addOutcome = () => {
    const newId = (outcomes.length + 1).toString();
    setOutcomes([...outcomes, { id: newId, name: '' }]);
  };

  const removeOutcome = (id) => {
    if (outcomes.length > 2) {
      setOutcomes(outcomes.filter(outcome => outcome.id !== id));
    }
  };

  const updateOutcome = (id, name) => {
    setOutcomes(outcomes.map(outcome => 
      outcome.id === id ? { ...outcome, name } : outcome
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || outcomes.some(o => !o.name.trim()) || isCreating) return;

    setIsCreating(true);
    try {
      const marketData = {
        question: question.trim(),
        outcomes: outcomes.filter(o => o.name.trim())
      };
      
      await onCreateMarket(marketData);
      
      // Reset form
      setQuestion('');
      setOutcomes([{ id: '1', name: '' }, { id: '2', name: '' }]);
    } catch (error) {
      console.error('Error creating market:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const isValid = question.trim() && outcomes.every(o => o.name.trim()) && outcomes.length >= 2;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface rounded-lg shadow-card p-lg">
        <div className="mb-lg">
          <h2 className="text-display font-bold text-textPrimary mb-2">Create Prediction Market</h2>
          <p className="text-body text-textSecondary">
            Engage your audience with instant prediction markets. Ask a question, define outcomes, and start earning revenue from predictions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-lg">
          {/* Question Input */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Market Question
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="e.g., Will this stream hit 1000 viewers in the next hour?"
              rows={3}
              maxLength={200}
              required
            />
            <div className="text-right text-xs text-textSecondary mt-1">
              {question.length}/200
            </div>
          </div>

          {/* Outcomes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-textPrimary">
                Possible Outcomes (2-6)
              </label>
              <button
                type="button"
                onClick={addOutcome}
                disabled={outcomes.length >= 6}
                className="text-sm text-primary hover:text-blue-700 disabled:text-textSecondary disabled:cursor-not-allowed flex items-center gap-1"
              >
                <Plus className="h-4 w-4" />
                Add outcome
              </button>
            </div>
            
            <div className="space-y-sm">
              {outcomes.map((outcome, index) => (
                <div key={outcome.id} className="flex gap-sm">
                  <input
                    type="text"
                    value={outcome.name}
                    onChange={(e) => updateOutcome(outcome.id, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder={`Outcome ${index + 1} (e.g., Yes, No)`}
                    maxLength={50}
                    required
                  />
                  {outcomes.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOutcome(outcome.id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Market Settings Preview */}
          <div className="bg-gray-50 rounded-md p-md">
            <h3 className="text-sm font-medium text-textPrimary mb-2">Market Settings</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-textSecondary" />
                <span className="text-textSecondary">Creator Cut:</span>
                <span className="font-medium">5%</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-textSecondary" />
                <span className="text-textSecondary">Duration:</span>
                <span className="font-medium">Manual resolve</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-textSecondary" />
                <span className="text-textSecondary">Min bet:</span>
                <span className="font-medium">0.001 ETH</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isValid || isCreating}
            className="w-full px-lg py-md bg-primary text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isCreating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Creating Market...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Create Market
              </>
            )}
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-lg p-md bg-blue-50 rounded-md">
          <h4 className="text-sm font-medium text-blue-900 mb-1">How it works:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Your market will be posted as a Farcaster Frame</li>
            <li>• Users can place bets directly from their feed</li>
            <li>• You earn 5% of the total pool when resolved</li>
            <li>• Resolve manually when the outcome is known</li>
          </ul>
        </div>
      </div>
    </div>
  );
}