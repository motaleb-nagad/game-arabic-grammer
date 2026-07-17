import { env } from '../env';

// Reward-point ↔ BDT conversion. Points-per-BDT is configurable via env.
export function pointsToBdt(points: number): number {
  return Math.floor(points / env.rewardPointsPerBdt);
}

// Points required for a whole-taka BDT amount.
export function bdtToPoints(bdt: number): number {
  return bdt * env.rewardPointsPerBdt;
}
