import React, { useState } from 'react';
import { Clock, Users, DollarSign, Trophy, TrendingUp } from 'lucide-react';
import { OutcomeButton } from './OutcomeButton';

export function MarketCard({ market, onPlaceBet, variant = 'active' }) {
  const [selectedOutcome, setSelectedOutcome] = useState(null);
  const [showBetModal, setShowBetModal] = useState(false);

  const formatTime = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m ago`;
    }
    return `${minutes}m ago`;
  };

  const handleOutcomeClick = (outcome) => {
    if (variant === 'resolved') return;
    setSelectedOutcome(outcome);
    setShowBetModal(true);
  };

  return (
    <div className={`bg-surface rounded-lg shadow-card p-lg transition-all hover:shadow-lg ${
      variant === 'resolved' ? 'opacity-75' : ''
    }`}>
      <div className="flex items-start justify-between mb-md">
        <div className="flex-1">
          <h3 className="text-heading font-semibold text-textPrimary mb-2">
            {market.question}
          </h3>
          
          <div className="flex flex-wrap items-center gap-md text-caption">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{formatTime(market.creationTimestamp)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{market.participants} participants</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              <span>{market.poolAmount} ETH pool</span>
            </div>
          </div>
        </div>

        <div className={`px-2 py-1 rounded-sm text-xs font-medium ${
          market.status === 'active' 
            ? 'bg-green-100 text-green-800' 
            : market.status === 'resolved'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {market.status}
        </div>
      </div>

      <div className="space-y-sm">
        {market.outcomes.map((outcome) => (
          <OutcomeButton
            key={outcome.id}
            outcome={outcome}
            onClick={() => handleOutcomeClick(outcome)}
            variant={variant === 'resolved' ? 'disabled' : 'betting'}
            isWinner={market.winningOutcomeId === outcome.id}
          />
        ))}
      </div>

      {market.status === 'resolved' && market.winningOutcomeId && (
        <div className="mt-md p-sm bg-green-50 rounded-md flex items-center gap-2">
          <Trophy className="h-4 w-4 text-green-600" />
          <span className="text-sm text-green-800">
            Resolved: {market.outcomes.find(o => o.id === market.winningOutcomeId)?.name} won
          </span>
        </div>
      )}

      {showBetModal && selectedOutcome && (
        <BetModal
          outcome={selectedOutcome}
          market={market}
          onClose={() => setShowBetModal(false)}
          onPlaceBet={onPlaceBet}
        />
      )}
    </div>
  );
}

function BetModal({ outcome, market, onClose, onPlaceBet }) {
  const [betAmount, setBetAmount] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!betAmount || isPlacing) return;

    setIsPlacing(true);
    try {
      await onPlaceBet(market.marketId, outcome.id, parseFloat(betAmount));
      onClose();
    } catch (error) {
      console.error('Error placing bet:', error);
    } finally {
      setIsPlacing(false);
    }
  };

  const potentialWin = betAmount ? (parseFloat(betAmount) / outcome.odds).toFixed(3) : '0';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-lg max-w-md w-full">
        <h3 className="text-heading font-semibold mb-md">Place Your Bet</h3>
        
        <div className="mb-md">
          <p className="text-sm text-textSecondary mb-2">Betting on:</p>
          <p className="font-medium text-textPrimary">{outcome.name}</p>
          <p className="text-sm text-textSecondary">
            Current odds: {(outcome.odds * 100).toFixed(1)}%
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-md">
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Bet Amount (ETH)
            </label>
            <input
              type="number"
              step="0.001"
              min="0.001"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="0.01"
              required
            />
          </div>

          {betAmount && (
            <div className="bg-gray-50 p-sm rounded-md">
              <p className="text-sm text-textSecondary">
                Potential payout: <span className="font-medium">{potentialWin} ETH</span>
              </p>
            </div>
          )}

          <div className="flex gap-sm">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!betAmount || isPlacing}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isPlacing ? 'Placing...' : 'Place Bet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}