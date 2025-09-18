import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { MarketList } from './components/MarketList';
import { MarketCreator } from './components/MarketCreator';
import { CreatorDashboard } from './components/CreatorDashboard';
import { NotificationBanner } from './components/NotificationBanner';
import { useStore } from './store/useStore';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const { isConnected } = useAccount();
  const { 
    markets, 
    userProfile, 
    userBets, 
    view, 
    setView, 
    createMarket, 
    placeBet, 
    resolveMarket 
  } = useStore();
  
  const { createSession } = usePaymentContext();
  const [notification, setNotification] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const showNotification = (message, variant = 'info') => {
    setNotification({ message, variant });
  };

  const handleCreateMarket = async (marketData) => {
    if (!isConnected) {
      showNotification('Please connect your wallet to create a market', 'warning');
      return;
    }

    try {
      setIsProcessing(true);
      
      // Simulate payment for market creation
      await createSession('$0.005'); // Small fee for market creation
      
      const newMarket = createMarket(marketData);
      setView('markets');
      showNotification(
        `Market "${newMarket.question}" created successfully!`, 
        'success'
      );
    } catch (error) {
      console.error('Error creating market:', error);
      showNotification(
        error.message || 'Failed to create market. Please try again.', 
        'warning'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePlaceBet = async (marketId, outcomeId, amount) => {
    if (!isConnected) {
      showNotification('Please connect your wallet to place a bet', 'warning');
      return;
    }

    try {
      setIsProcessing(true);
      
      // Process payment for the bet
      await createSession(`$${amount * 3000}`); // Simulate ETH to USD conversion
      
      const bet = placeBet(marketId, outcomeId, amount);
      showNotification(
        `Bet placed successfully! ${amount} ETH on your chosen outcome.`, 
        'success'
      );
    } catch (error) {
      console.error('Error placing bet:', error);
      showNotification(
        error.message || 'Failed to place bet. Please try again.', 
        'warning'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResolveMarket = async (marketId, winningOutcomeId) => {
    try {
      resolveMarket(marketId, winningOutcomeId);
      showNotification('Market resolved successfully!', 'success');
    } catch (error) {
      console.error('Error resolving market:', error);
      showNotification('Failed to resolve market. Please try again.', 'warning');
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        view={view} 
        setView={setView} 
        userProfile={userProfile}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-lg">
        {!isConnected && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-md mb-lg">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <p className="text-yellow-800 text-sm">
                Connect your wallet to create markets and place bets
              </p>
            </div>
          </div>
        )}

        {view === 'markets' && (
          <MarketList 
            markets={markets} 
            onPlaceBet={handlePlaceBet}
          />
        )}
        
        {view === 'create' && (
          <MarketCreator 
            onCreateMarket={handleCreateMarket}
          />
        )}
        
        {view === 'dashboard' && (
          <CreatorDashboard 
            markets={markets}
            userProfile={userProfile}
            onResolveMarket={handleResolveMarket}
          />
        )}
      </main>

      {/* Processing Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-lg text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent mx-auto mb-md"></div>
            <p className="text-textPrimary">Processing transaction...</p>
            <p className="text-sm text-textSecondary">Please confirm in your wallet</p>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <NotificationBanner
          message={notification.message}
          variant={notification.variant}
          onDismiss={() => setNotification(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-xl py-lg">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-textSecondary text-sm">
            PredictaStream - Monetize your stream instantly with dynamic prediction markets
          </p>
          <p className="text-textSecondary text-xs mt-2">
            Built on Base • Powered by Farcaster Frames
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;