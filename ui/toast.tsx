import { Toaster as HotToaster, toast as hotToast } from 'react-hot-toast';

export const Toaster = () => {
  return <HotToaster />;
};

export const toast = hotToast;
