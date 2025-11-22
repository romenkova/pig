import { useParams } from 'next/navigation';

export function useMonthSlug() {
  const { month } = useParams<{ month: string }>();

  return { month };
}
