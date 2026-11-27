export type PlanType = 'FREE' | 'PLUS' | 'PRO';

export enum PlanTypeEnum {
  FREE = 'FREE',
  PLUS = 'PLUS',
  PRO = 'PRO',
}

/** How long a fresh FREE account stays valid, stamped on the store at signup. */
export const FREE_PLAN_TRIAL_DAYS = 7;
