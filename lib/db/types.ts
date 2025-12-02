import { item, subscription } from '@schema';

export type ItemSelect = typeof item.$inferSelect;
export type SubscriptionSelect = typeof subscription.$inferSelect;
export type ItemUpdate = typeof item.$inferInsert;
export type SubscriptionUpdate = typeof subscription.$inferInsert;
