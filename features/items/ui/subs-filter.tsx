import { useSearchParam } from '@/hooks/use-search-param';
import { SearchParamsKey } from '@/lib/utils';
import { Button } from '@/ui/primitives';
import React from 'react';

export const SubsFilter: React.FC = () => {
  const { get, toggle } = useSearchParam(SearchParamsKey.details);
  const shouldShowDetails = get() === 'true';

  return (
    <div className="flex space-x-1">
      <Button
        size="sm"
        variant={shouldShowDetails ? 'primary' : 'secondary'}
        onClick={() => toggle(false)}
      >
        Show all
      </Button>
    </div>
  );
};
