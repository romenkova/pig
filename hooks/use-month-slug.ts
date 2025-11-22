import { getCurrentMonthSlug } from '@/lib/utils';
import { useParams } from 'next/navigation';

export function useMonthSlug() {
  const { month } = useParams<{ month: string }>();

  return { month: month ?? getCurrentMonthSlug() };
}
