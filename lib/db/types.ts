import { itemsTable } from './schema';

export type ItemSelect = typeof itemsTable.$inferSelect;
export type ItemUpdate = typeof itemsTable.$inferInsert;
