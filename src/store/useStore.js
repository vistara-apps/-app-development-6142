import { useState, useCallback } from 'react';

// Mock data store - in production, this would be connected to Base blockchain
const initialMarkets = [
  {
    marketId: '1',
    creatorId: 'creator-1',
    question: 'Will this stream hit 1000 viewers in the next hour?',
    outcomes: [
      { id: 'yes', name: 'Yes', odds: 0.6, pool: 245 },
      { id: 'no', name: 'No', odds: 0.4, pool: 155 }
    ],
    status: 'active',
    creationTimestamp: Date.now() - 3600000,
    poolAmount: 400,
    creatorCutPercentage: 5,
    participants: 23
  },
  {
    marketId: '2',
    creatorId: 'creator-1',
    question: 'Next game result: Win or Loss?',
    outcomes: [
      { id: 'win', name: 'Win', odds: 0.7, pool: 350 },
      { id: 'loss', name: 'Loss', odds: 0.3, pool: 150 }
    ],
    status: 'active',
    creationTimestamp: Date.now() - 1800000,
    poolAmount: 500,
    creatorCutPercentage: 5,
    participants: 31
  },
  {
    marketId: '3',
    creatorId: 'creator-2',
    question: 'Will the price of ETH go above $4000 by end of stream?',
    outcomes: [
      { id: 'above', name: 'Above $4000', odds: 0.45, pool: 180 },
      { id: 'below', name: 'Below $4000', odds: 0.55, pool: 220 }
    ],
    status: 'resolved',
    creationTimestamp: Date.now() - 7200000,
    resolutionTimestamp: Date.now() - 1800000,
    winningOutcomeId: 'below',
    poolAmount: 400,
    creatorCutPercentage: 5,
    participants: 18
  }
];

const initialProfile = {
  participantId: 'user-1',
  farcasterId: '@user123',
  walletAddress: '0x...',
  points: 1250,
  correctPredictions: 23,
  totalPredictions: 45,
  rank: 147
};

export function useStore() {
  const [markets, setMarkets] = useState(initialMarkets);
  const [userProfile, setUserProfile] = useState(initialProfile);
  const [userBets, setUserBets] = useState([]);
  const [view, setView] = useState('markets'); // 'markets', 'create', 'dashboard'

  const createMarket = useCallback((marketData) => {
    const newMarket = {
      marketId: Date.now().toString(),
      creatorId: 'creator-1',
      status: 'active',
      creationTimestamp: Date.now(),
      poolAmount: 0,
      creatorCutPercentage: 5,
      participants: 0,
      outcomes: marketData.outcomes.map(outcome => ({
        ...outcome,
        odds: 1 / marketData.outcomes.length,
        pool: 0
      })),
      ...marketData
    };
    setMarkets(prev => [newMarket, ...prev]);
    return newMarket;
  }, []);

  const placeBet = useCallback((marketId, outcomeId, amount) => {
    const bet = {
      betId: Date.now().toString(),
      marketId,
      participantId: userProfile.participantId,
      outcomeId,
      betAmount: amount,
      betTimestamp: Date.now(),
      status: 'pending'
    };

    setUserBets(prev => [bet, ...prev]);
    
    // Update market pools and odds
    setMarkets(prev => prev.map(market => {
      if (market.marketId === marketId) {
        const updatedOutcomes = market.outcomes.map(outcome => {
          if (outcome.id === outcomeId) {
            return {
              ...outcome,
              pool: outcome.pool + amount
            };
          }
          return outcome;
        });
        
        const totalPool = updatedOutcomes.reduce((sum, outcome) => sum + outcome.pool, 0);
        const updatedOutcomesWithOdds = updatedOutcomes.map(outcome => ({
          ...outcome,
          odds: totalPool > 0 ? outcome.pool / totalPool : 1 / updatedOutcomes.length
        }));

        return {
          ...market,
          outcomes: updatedOutcomesWithOdds,
          poolAmount: totalPool,
          participants: market.participants + 1
        };
      }
      return market;
    }));

    return bet;
  }, [userProfile.participantId]);

  const resolveMarket = useCallback((marketId, winningOutcomeId) => {
    setMarkets(prev => prev.map(market => {
      if (market.marketId === marketId) {
        return {
          ...market,
          status: 'resolved',
          resolutionTimestamp: Date.now(),
          winningOutcomeId
        };
      }
      return market;
    }));

    // Update user bets status
    setUserBets(prev => prev.map(bet => {
      if (bet.marketId === marketId) {
        return {
          ...bet,
          status: bet.outcomeId === winningOutcomeId ? 'won' : 'lost'
        };
      }
      return bet;
    }));
  }, []);

  return {
    markets,
    userProfile,
    userBets,
    view,
    setView,
    createMarket,
    placeBet,
    resolveMarket
  };
}