export interface Summary {
  total: {
    income?: number;
    expense?: number;
  };
  diff: number;
  daily: number;
  daysCount: number;
}
