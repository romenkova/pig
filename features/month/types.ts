export interface Summary {
  total: {
    income?: number;
    expense?: number;
    subs?: number;
  };
  diff: number;
  daily: number;
  daysCount: number;
}
