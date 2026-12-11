import { createContext } from 'react';

export type CaseReturnOrigin = 'projects' | 'skills' | null;

export interface PortfolioStateContextValue {
  selectedTechId: string;
  setSelectedTechId: (techId: string) => void;
  projectFilterTechId: string | null;
  setProjectFilterTechId: (techId: string | null) => void;
  carouselIndex: number;
  setCarouselIndex: (index: number) => void;
  carouselScrollLeft: number;
  setCarouselScrollLeft: (scrollLeft: number) => void;
  returnOrigin: CaseReturnOrigin;
  setReturnOrigin: (origin: CaseReturnOrigin) => void;
}

export const PortfolioStateContext = createContext<PortfolioStateContextValue | undefined>(
  undefined,
);
