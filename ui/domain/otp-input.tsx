'use client';

import BaseOtpInput from 'react-otp-input';
import { BaseInput } from '../primitives/base-input';

interface IProps {
  value?: string;
  onChange: (value: string) => void;
  error?: string;
}

export const OtpInput: React.FC<IProps> = ({ value = '', onChange, error }) => {
  return (
    <div>
      <BaseOtpInput
        value={value}
        onChange={onChange}
        numInputs={6}
        shouldAutoFocus
        renderSeparator={<span className="w-2" />}
        renderInput={(props) => (
          <BaseInput {...props} className="text-xl" type="tel" error={error} />
        )}
      />
      {error && (
        <div className="text-sm text-red-800 dark:text-red-400 mt-2">
          {error}
        </div>
      )}
    </div>
  );
};
