import React from 'react';
import { TrendingUp, Trophy } from 'lucide-react';

export function OutcomeButton({ outcome, onClick, variant = 'betting', isWinner = false }) {
  const isDisabled = variant === 'disabled';
  
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`w-full p-sm rounded-md border transition-all ${
        isDisabled 
          ? 'cursor-not-allowed opacity-60' 
          : 'hover:shadow-md transform hover:-translate-y-0.5'
      } ${
        isWinner 
          ? 'bg-green-50 border-green-200 text-green-800' 
          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isWinner && <Trophy className="h-4 w-4 text-green-600" />}
          <span className="font-medium">{outcome.name}</span>
        </div>
        
        <div className="flex items-center gap-md text-sm">
          <span className="text-textSecondary">
            {outcome.pool} ETH
          </span>
          <div className="flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            <span className="font-medium">
              {(outcome.odds * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}