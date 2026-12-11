import { useMemo, useState, type ReactNode } from 'react';
import { PortfolioStateContext, type CaseReturnOrigin } from '@/context/portfolio-state-context';

export function PortfolioStateProvider({ children }: { children: ReactNode }) {
  const [selectedTechId, setSelectedTechId] = useState('react');
  const [projectFilterTechId, setProjectFilterTechId] = useState<string | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselScrollLeft, setCarouselScrollLeft] = useState(0);
  const [returnOrigin, setReturnOrigin] = useState<CaseReturnOrigin>(null);

  const value = useMemo(
    () => ({
      selectedTechId,
      setSelectedTechId,
      projectFilterTechId,
      setProjectFilterTechId,
      carouselIndex,
      setCarouselIndex,
      carouselScrollLeft,
      setCarouselScrollLeft,
      returnOrigin,
      setReturnOrigin,
    }),
    [selectedTechId, projectFilterTechId, carouselIndex, carouselScrollLeft, returnOrigin],
  );

  return <PortfolioStateContext.Provider value={value}>{children}</PortfolioStateContext.Provider>;
}
