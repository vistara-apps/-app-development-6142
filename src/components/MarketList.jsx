import React, { useState } from 'react';
import { Search, Filter, TrendingUp, Clock, Users } from 'lucide-react';
import { MarketCard } from './MarketCard';

export function MarketList({ markets, onPlaceBet }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filteredMarkets = markets
    .filter(market => {
      const matchesSearch = market.question.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || market.status === filterStatus;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return b.creationTimestamp - a.creationTimestamp;
        case 'popular':
          return b.participants - a.participants;
        case 'pool':
          return b.poolAmount - a.poolAmount;
        default:
          return 0;
      }
    });

  const activeMarkets = filteredMarkets.filter(m => m.status === 'active');
  const resolvedMarkets = filteredMarkets.filter(m => m.status === 'resolved');

  return (
    <div className="space-y-lg">
      {/* Header */}
      <div className="text-center mb-lg">
        <h2 className="text-display font-bold text-textPrimary mb-2">Live Prediction Markets</h2>
        <p className="text-body text-textSecondary max-w-2xl mx-auto">
          Join the excitement! Place your bets on live prediction markets and earn rewards for correct predictions.
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-surface rounded-lg shadow-card p-md">
        <div className="flex flex-col sm:flex-row gap-md">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textSecondary" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Search markets..."
            />
          </div>

          {/* Filter by Status */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Markets</option>
            <option value="active">Active</option>
            <option value="resolved">Resolved</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="recent">Most Recent</option>
            <option value="popular">Most Popular</option>
            <option value="pool">Largest Pool</option>
          </select>
        </div>
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
        <div className="bg-surface rounded-lg p-md shadow-card text-center">
          <TrendingUp className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-xl font-bold text-textPrimary">{activeMarkets.length}</p>
          <p className="text-caption">Active Markets</p>
        </div>
        <div className="bg-surface rounded-lg p-md shadow-card text-center">
          <Users className="h-6 w-6 text-accent mx-auto mb-2" />
          <p className="text-xl font-bold text-textPrimary">
            {markets.reduce((sum, m) => sum + m.participants, 0)}
          </p>
          <p className="text-caption">Total Participants</p>
        </div>
        <div className="bg-surface rounded-lg p-md shadow-card text-center">
          <Clock className="h-6 w-6 text-purple-500 mx-auto mb-2" />
          <p className="text-xl font-bold text-textPrimary">
            {markets.reduce((sum, m) => sum + m.poolAmount, 0).toFixed(1)} ETH
          </p>
          <p className="text-caption">Total Pool Value</p>
        </div>
      </div>

      {/* Active Markets */}
      {activeMarkets.length > 0 && (
        <div>
          <h3 className="text-heading font-semibold mb-md flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Active Markets ({activeMarkets.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
            {activeMarkets.map(market => (
              <MarketCard
                key={market.marketId}
                market={market}
                onPlaceBet={onPlaceBet}
                variant="active"
              />
            ))}
          </div>
        </div>
      )}

      {/* Resolved Markets */}
      {resolvedMarkets.length > 0 && (
        <div>
          <h3 className="text-heading font-semibold mb-md flex items-center gap-2">
            <Clock className="h-5 w-5 text-textSecondary" />
            Recently Resolved ({resolvedMarkets.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
            {resolvedMarkets.slice(0, 4).map(market => (
              <MarketCard
                key={market.marketId}
                market={market}
                onPlaceBet={onPlaceBet}
                variant="resolved"
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredMarkets.length === 0 && (
        <div className="text-center py-xl">
          <TrendingUp className="h-12 w-12 text-textSecondary mx-auto mb-md" />
          <p className="text-textSecondary mb-2">No markets found</p>
          <p className="text-sm text-textSecondary">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filters'
              : 'Markets will appear here once creators start posting them'
            }
          </p>
        </div>
      )}
    </div>
  );
}