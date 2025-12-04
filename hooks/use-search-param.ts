import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function useSearchParam(key: string) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const remove = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  const set = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  const get = () => searchParams.get(key);

  const toggle = () => {
    const current = get();
    if (current) remove();
    else set('true');
  };

  return { remove, set, get, toggle };
}
