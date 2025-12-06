import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function useSearchParam(key: string) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const remove = (scroll = false) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll });
  };

  const set = (value: string, scroll = false) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll });
  };

  const get = () => searchParams.get(key);

  const toggle = (scroll = false) => {
    const current = get();
    if (current) remove(scroll);
    else set('true', scroll);
  };

  return { remove, set, get, toggle };
}
