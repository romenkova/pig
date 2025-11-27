import { Toaster as HotToaster, toast as hotToast } from 'react-hot-toast';

export const Toaster = () => {
  return <HotToaster position="bottom-center" />;
};

export const toast = hotToast;
