import { ItemSelect } from '@/lib/db/types';

export const categories: {
  id: ItemSelect['category'];
  label: string;
}[] = [
  { id: 'savings', label: 'Savings' },
  { id: 'work', label: 'Work' },
  { id: 'transport', label: 'Transport / Auto' },
  { id: 'credit', label: 'Credit' },
  { id: 'family', label: 'Family' },
  { id: 'health', label: 'Health' },
  { id: 'sport', label: 'Sport' },
  { id: 'travel', label: 'Travel' },
  { id: 'utilities', label: 'Utilities' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'personal', label: 'Personal' },
  { id: 'education', label: 'Education' },
  { id: 'other', label: 'Other' },
];
