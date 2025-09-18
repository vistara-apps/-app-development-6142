import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, BarChart3, Plus } from 'lucide-react';

export function Header({ view, setView, userProfile }) {
  return (
    <header className="bg-surface shadow-card sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-semibold text-textPrimary">PredictaStream</h1>
            </div>
            
            <nav className="hidden sm:flex space-x-1">
              <button
                onClick={() => setView('markets')}
                className={`px-md py-sm rounded-md text-sm font-medium transition-colors ${
                  view === 'markets' 
                    ? 'bg-primary text-white' 
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                Markets
              </button>
              <button
                onClick={() => setView('create')}
                className={`px-md py-sm rounded-md text-sm font-medium transition-colors ${
                  view === 'create' 
                    ? 'bg-primary text-white' 
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                <Plus className="h-4 w-4 inline mr-1" />
                Create
              </button>
              <button
                onClick={() => setView('dashboard')}
                className={`px-md py-sm rounded-md text-sm font-medium transition-colors ${
                  view === 'dashboard' 
                    ? 'bg-primary text-white' 
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                <BarChart3 className="h-4 w-4 inline mr-1" />
                Dashboard
              </button>
            </nav>
          </div>

          <div className="flex items-center space-x-md">
            {userProfile && (
              <div className="hidden sm:flex items-center space-x-2 text-sm">
                <span className="text-textSecondary">Points:</span>
                <span className="font-semibold text-accent">{userProfile.points}</span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>

        {/* Mobile navigation */}
        <nav className="sm:hidden flex justify-center space-x-1 mt-md">
          <button
            onClick={() => setView('markets')}
            className={`px-md py-sm rounded-md text-sm font-medium transition-colors ${
              view === 'markets' 
                ? 'bg-primary text-white' 
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Markets
          </button>
          <button
            onClick={() => setView('create')}
            className={`px-md py-sm rounded-md text-sm font-medium transition-colors ${
              view === 'create' 
                ? 'bg-primary text-white' 
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Create
          </button>
          <button
            onClick={() => setView('dashboard')}
            className={`px-md py-sm rounded-md text-sm font-medium transition-colors ${
              view === 'dashboard' 
                ? 'bg-primary text-white' 
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
}