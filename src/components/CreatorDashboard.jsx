import React, { useState } from 'react';
import { BarChart3, DollarSign, Users, TrendingUp, Trophy, Clock } from 'lucide-react';

export function CreatorDashboard({ markets, userProfile, onResolveMarket, variant = 'insights' }) {
  const [activeTab, setActiveTab] = useState('insights');

  const creatorMarkets = markets.filter(market => market.creatorId === 'creator-1');
  const activeMarkets = creatorMarkets.filter(market => market.status === 'active');
  const resolvedMarkets = creatorMarkets.filter(market => market.status === 'resolved');
  
  const totalRevenue = creatorMarkets.reduce((sum, market) => 
    sum + (market.poolAmount * market.creatorCutPercentage / 100), 0
  );
  
  const totalParticipants = creatorMarkets.reduce((sum, market) => 
    sum + market.participants, 0
  );

  const avgMarketSize = creatorMarkets.length > 0 
    ? creatorMarkets.reduce((sum, market) => sum + market.poolAmount, 0) / creatorMarkets.length
    : 0;

  return (
    <div className="space-y-lg">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('insights')}
          className={`flex-1 px-md py-sm text-sm font-medium rounded-md transition-colors ${
            activeTab === 'insights'
              ? 'bg-surface text-textPrimary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          <BarChart3 className="h-4 w-4 inline mr-1" />
          Insights
        </button>
        <button
          onClick={() => setActiveTab('markets')}
          className={`flex-1 px-md py-sm text-sm font-medium rounded-md transition-colors ${
            activeTab === 'markets'
              ? 'bg-surface text-textPrimary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          <TrendingUp className="h-4 w-4 inline mr-1" />
          Markets
        </button>
      </div>

      {activeTab === 'insights' && (
        <div className="space-y-lg">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
            <div className="bg-surface rounded-lg p-md shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-caption">Total Revenue</p>
                  <p className="text-xl font-bold text-textPrimary">{totalRevenue.toFixed(3)} ETH</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className="bg-surface rounded-lg p-md shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-caption">Total Participants</p>
                  <p className="text-xl font-bold text-textPrimary">{totalParticipants}</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            <div className="bg-surface rounded-lg p-md shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-caption">Active Markets</p>
                  <p className="text-xl font-bold text-textPrimary">{activeMarkets.length}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
            </div>

            <div className="bg-surface rounded-lg p-md shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-caption">Avg Market Size</p>
                  <p className="text-xl font-bold text-textPrimary">{avgMarketSize.toFixed(2)} ETH</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-500" />
              </div>
            </div>
          </div>

          {/* Performance Chart Placeholder */}
          <div className="bg-surface rounded-lg p-lg shadow-card">
            <h3 className="text-heading font-semibold mb-md">Market Performance</h3>
            <div className="h-64 bg-gray-100 rounded-md flex items-center justify-center">
              <div className="text-center text-textSecondary">
                <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                <p>Performance chart would go here</p>
                <p className="text-sm">Integration with chart library needed</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-surface rounded-lg p-lg shadow-card">
            <h3 className="text-heading font-semibold mb-md">Recent Activity</h3>
            <div className="space-y-sm">
              {creatorMarkets.slice(0, 5).map((market) => (
                <div key={market.marketId} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <div>
                    <p className="font-medium text-textPrimary truncate max-w-xs">
                      {market.question}
                    </p>
                    <p className="text-caption">
                      {market.participants} participants • {market.poolAmount} ETH pool
                    </p>
                  </div>
                  <div className={`px-2 py-1 rounded-sm text-xs font-medium ${
                    market.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {market.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'markets' && (
        <div className="space-y-lg">
          {/* Active Markets */}
          {activeMarkets.length > 0 && (
            <div>
              <h3 className="text-heading font-semibold mb-md flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Active Markets ({activeMarkets.length})
              </h3>
              <div className="space-y-md">
                {activeMarkets.map((market) => (
                  <MarketManagementCard 
                    key={market.marketId} 
                    market={market} 
                    onResolve={onResolveMarket}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Resolved Markets */}
          {resolvedMarkets.length > 0 && (
            <div>
              <h3 className="text-heading font-semibold mb-md flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Resolved Markets ({resolvedMarkets.length})
              </h3>
              <div className="space-y-md">
                {resolvedMarkets.map((market) => (
                  <MarketManagementCard 
                    key={market.marketId} 
                    market={market} 
                    onResolve={onResolveMarket}
                    isResolved
                  />
                ))}
              </div>
            </div>
          )}

          {creatorMarkets.length === 0 && (
            <div className="text-center py-xl">
              <TrendingUp className="h-12 w-12 text-textSecondary mx-auto mb-md" />
              <p className="text-textSecondary">No markets created yet</p>
              <p className="text-sm text-textSecondary">Create your first market to start earning!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MarketManagementCard({ market, onResolve, isResolved = false }) {
  const [showResolveModal, setShowResolveModal] = useState(false);

  const revenue = market.poolAmount * market.creatorCutPercentage / 100;

  return (
    <div className="bg-surface rounded-lg p-lg shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-md">
        <div className="flex-1">
          <h4 className="font-semibold text-textPrimary mb-2">{market.question}</h4>
          
          <div className="flex flex-wrap gap-md text-caption mb-md">
            <span>{market.participants} participants</span>
            <span>{market.poolAmount} ETH total pool</span>
            <span className="text-green-600 font-medium">{revenue.toFixed(3)} ETH revenue</span>
          </div>

          <div className="space-y-1">
            {market.outcomes.map((outcome) => (
              <div key={outcome.id} className="flex items-center justify-between text-sm">
                <span>{outcome.name}</span>
                <span className="font-medium">{(outcome.odds * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {!isResolved && (
            <button
              onClick={() => setShowResolveModal(true)}
              className="px-md py-sm bg-primary text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Resolve Market
            </button>
          )}
          
          <div className={`px-2 py-1 rounded-sm text-xs font-medium text-center ${
            market.status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {market.status}
          </div>
        </div>
      </div>

      {showResolveModal && (
        <ResolveMarketModal
          market={market}
          onClose={() => setShowResolveModal(false)}
          onResolve={onResolve}
        />
      )}
    </div>
  );
}

function ResolveMarketModal({ market, onClose, onResolve }) {
  const [selectedOutcome, setSelectedOutcome] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedOutcome) return;
    
    onResolve(market.marketId, selectedOutcome);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-lg max-w-md w-full">
        <h3 className="text-heading font-semibold mb-md">Resolve Market</h3>
        
        <p className="text-sm text-textSecondary mb-md">
          Select the winning outcome for: <span className="font-medium">{market.question}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-md">
          <div className="space-y-2">
            {market.outcomes.map((outcome) => (
              <label key={outcome.id} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="outcome"
                  value={outcome.id}
                  checked={selectedOutcome === outcome.id}
                  onChange={(e) => setSelectedOutcome(e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <span className="flex-1">{outcome.name}</span>
                <span className="text-sm text-textSecondary">{outcome.pool} ETH</span>
              </label>
            ))}
          </div>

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
              disabled={!selectedOutcome}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Resolve Market
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}