import { useContext } from 'react';
import { PortfolioStateContext } from '@/context/portfolio-state-context';

export function usePortfolioState() {
  const context = useContext(PortfolioStateContext);
  if (!context) {
    throw new Error('usePortfolioState must be used within PortfolioStateProvider');
  }
  return context;
}
