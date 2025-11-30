import { renderHook } from '@testing-library/react';
import { useIsSupported } from './use-is-supported';

describe('useIsSupported', () => {
  const originalServiceWorker = navigator.serviceWorker;
  const originalPushManager = window.PushManager;

  afterEach(() => {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: originalServiceWorker,
      writable: true,
      configurable: true,
    });

    Object.defineProperty(window, 'PushManager', {
      value: originalPushManager,
      writable: true,
      configurable: true,
    });
  });

  it('should return true when both serviceWorker and PushManager are supported', () => {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: {},
      writable: true,
      configurable: true,
    });

    Object.defineProperty(window, 'PushManager', {
      value: {},
      writable: true,
      configurable: true,
    });

    const { result } = renderHook(() => useIsSupported());

    expect(result.current).toBe(true);
  });

  it('should return false when serviceWorker is not supported', () => {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: undefined,
      writable: true,
      configurable: true,
    });

    Object.defineProperty(window, 'PushManager', {
      value: {},
      writable: true,
      configurable: true,
    });

    const { result } = renderHook(() => useIsSupported());

    expect(result.current).toBe(false);
  });

  it('should return false when PushManager is not supported', () => {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: {},
      writable: true,
      configurable: true,
    });

    Object.defineProperty(window, 'PushManager', {
      value: undefined,
      writable: true,
      configurable: true,
    });

    const { result } = renderHook(() => useIsSupported());

    expect(result.current).toBe(false);
  });

  it('should return false when neither is supported', () => {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: undefined,
      writable: true,
      configurable: true,
    });

    Object.defineProperty(window, 'PushManager', {
      value: undefined,
      writable: true,
      configurable: true,
    });

    const { result } = renderHook(() => useIsSupported());

    expect(result.current).toBe(false);
  });

  it('should return a boolean value', () => {
    const { result } = renderHook(() => useIsSupported());

    expect(typeof result.current).toBe('boolean');
  });
});
