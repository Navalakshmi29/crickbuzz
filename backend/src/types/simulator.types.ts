import type { ExtraType, WicketType } from '@crickpulse/shared';

export interface SimulatedBallOutcome {
  runsOffBat: number;
  extraRuns: number;
  totalRuns: number;
  extraType: ExtraType;
  isLegalDelivery: boolean;
  isBoundaryFour: boolean;
  isBoundarySix: boolean;
  isWicket: boolean;
  wicketType?: WicketType;
  shortLabel: string;
}
