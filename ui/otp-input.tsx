'use client';

import BaseOtpInput from 'react-otp-input';
import { BaseInput } from './base-input';

interface IProps {
  value: string;
  onChange: (value: string) => void;
}

export const OtpInput: React.FC<IProps> = ({ value, onChange }) => {
  return (
    <BaseOtpInput
      value={value}
      onChange={onChange}
      numInputs={6}
      shouldAutoFocus
      renderSeparator={<span className="w-2" />}
      renderInput={(props) => (
        <BaseInput {...props} className="text-xl" type="tel" />
      )}
    />
  );
};
